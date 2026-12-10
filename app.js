(() => {
  'use strict';

  // 01. CONFIGURATION AND STATE
  const albums = window.ALBUMS || [];
  const birthday = window.BIRTHDAY || {};
  const $ = id => document.getElementById(id);
  // Shorthand references to the key HTML elements (matched by their IDs).
  const audio = $('audio');
  const tray = $('tray');
  const lid = $('lid');
  const shelves = $('shelves');
  const ghost = $('dragGhost');
  const byId = new Map(albums.map(a => [a.id, a]));
  let slots = Array.from({ length: Math.max(12, albums.length) }, (_, i) => albums[i]?.id ?? null);
  // Player state. These variables change as the visitor uses the room.
  let loaded = null; // ID of the disc inside the player, or null
  let isOpen = false; // Whether the CD lid is open
  let selected = null; // ID of a tapped/selected disc
  let trackIndex = 0; // Track number, starting at zero
  let drag = null; // Active pointer gesture (mouse or touch)
  let repeat = false; // Repeat the entire CD
  let lastVolume = .65; // Last nonzero volume, for unmuting
  let playbackRequest = 0; // Prevents old async play requests from taking over
  let confettiTimer = null;

  // 02. RENDERING — build discs, acrylic mounts and the player display.
  // The slots array stores CD IDs; null means that mount is empty.
  function say(message) {
    $('status').textContent = message;
  }
  function art(album) {
    const el = document.createElement('span');
    el.className = 'disc-art';
    el.style.backgroundImage = `url(${JSON.stringify(album.cover)})`;
    return el;
  }
  function disc(id, inTray = false) {
    const album = byId.get(id), el = document.createElement('button');
    el.type = 'button';
    el.className = 'disc';
    el.dataset.disc = id;
    el.setAttribute('aria-label', `${album.title}, ${inTray ? 'in CD player' : 'on shelf'}. Select or drag.`);
    el.setAttribute('aria-pressed', String(selected === id));
    el.draggable = false;
    const label = document.createElement('span');
    label.className = 'held-title';
    label.textContent = album.title;
    label.setAttribute('aria-hidden', 'true');
    el.append(art(album), label);
    if (selected === id)
      el.classList.add('selected');
    return el;
  }
  // Rebuild the shelf and tray elements from the current state.
  function render() {
    shelves.replaceChildren();
    slots.forEach((id, i) => {
      const slot = document.createElement('div');
      slot.className = 'shelf';
      const holder = document.createElement('div');
      holder.className = 'shelf-holder';
      holder.dataset.slot = String(i);
      holder.tabIndex = 0;
      holder.setAttribute('role', 'group');
      holder.setAttribute('aria-label', `Shelf ${i + 1}, ${id ? byId.get(id).title : 'empty'}`);
      for (const side of ['left', 'right']) {
        const screw = document.createElement('span');
        screw.className = `shelf-screw screw-${side}`;
        screw.setAttribute('aria-hidden', 'true');
        holder.append(screw);
      }
      if (id)
        holder.append(disc(id));
      else {
        const empty = document.createElement('span');
        empty.className = 'empty-mark';
        empty.setAttribute('aria-hidden', 'true');
        holder.append(empty);
      }
      slot.append(holder);
      shelves.append(slot);
    });
    $('trayDisc').replaceChildren();
    $('lidDisc').replaceChildren();
    if (loaded) {
      const el = disc(loaded, true);
      el.tabIndex = isOpen ? 0 : -1;
      $('trayDisc').append(el);
      $('lidDisc').append(art(byId.get(loaded)));
    }
    $('trayDisc').inert = !isOpen;
    tray.tabIndex = isOpen ? 0 : -1;
    lid.classList.toggle('open', isOpen);
    lid.setAttribute('aria-expanded', String(isOpen));
    lid.setAttribute('aria-label', isOpen ? 'Close CD lid' : 'Open CD lid');
    $('eject').setAttribute('aria-label', isOpen ? 'Close CD lid' : 'Open CD lid');
    $('eject').querySelector('small').textContent = isOpen ? 'CLOSE' : 'OPEN';
    tray.setAttribute('aria-label', isOpen ? (loaded ? `Open CD tray, ${byId.get(loaded).title} inserted` : 'Open, empty CD tray. Select a CD and press Enter to insert it.') : 'Closed CD tray');
    updateDisplay();
  }

  // 03. LCD AND AUDIO — read the active track and update the digital display.
  function formatTime(s) {
    s = Number.isFinite(s) ? Math.floor(s) : 0;
    return `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  }
  function track() {
    return loaded ? byId.get(loaded).tracks[trackIndex] : null;
  }
  function currentAlbum() {
    return loaded ? byId.get(loaded) : null;
  }
  function updateDisplay() {
    const playing = !!loaded && !isOpen && !audio.paused && !audio.ended;
    $('boombox').classList.toggle('playing', playing);
    $('playIcon').textContent = playing ? 'Ⅱ' : '▶';
    $('play').setAttribute('aria-label', playing ? 'Pause' : 'Play');
    $('lcdMode').textContent = isOpen ? 'LID OPEN' : !loaded ? 'NO DISC' : playing ? `PLAY ${String(trackIndex + 1).padStart(2, '0')}` : audio.currentTime > 0 ? 'PAUSE' : 'READY';
    $('lcdTime').textContent = formatTime(audio.currentTime);
    $('lcdTrack').textContent = loaded ? (track()?.title || 'NO TRACK') : (isOpen ? 'DROP IN A CD' : 'INSERT DISC');
    $('lcdTrack').title = track()?.title || '';
  }
  // Pause playback, cancel pending play requests, and optionally rewind.
  function stop(reset = true) {
    playbackRequest++;
    audio.pause();
    if (reset) {
      try {
        audio.currentTime = 0;
      }
      catch {
      }
    }
    updateDisplay();
  }
  function loadTrack() {
    stop();
    const t = track();
    if (t?.src) {
      audio.src = t.src;
      audio.load();
    }
    else {
      audio.removeAttribute('src');
      audio.load();
    }
    updateDisplay();
  }

  // 04. LID AND DISC MOVEMENT — opening the lid stops the music.
  function setOpen(next) {
    if (next === isOpen)
      return;
    if (next)
      stop();
    isOpen = next;
    selected = null;
    render();
    say(isOpen ? (loaded ? 'Take the CD out and return it to a shelf.' : 'The lid is open. Pick a CD and place it in the tray.') : (loaded ? `${byId.get(loaded).title} is ready. Press PLAY.` : 'The lid is closed. Open it to insert a CD.'));
  }
  // Tap-to-select is the alternative to drag-and-drop (especially on phones).
  function selectDisc(id) {
    if (id === loaded && !isOpen) {
      say('Open the lid before taking the CD out.');
      return;
    }
    if (selected && selected !== id && slots.includes(id)) {
      moveDisc(selected, slots.indexOf(id));
      return;
    }
    selected = selected === id ? null : id;
    document.querySelectorAll('.disc').forEach(el => {
      const active = el.dataset.disc === selected;
      el.classList.toggle('selected', active);
      el.setAttribute('aria-pressed', String(active));
    });
    if (selected)
      say(selected === loaded ? 'CD selected. Choose any shelf.' : `${byId.get(selected).title} selected. ${isOpen && !loaded ? 'Tap the tray to insert it.' : !isOpen ? 'Open the lid, then select the CD again.' : 'Return the current CD to a shelf first.'} You can also move it to another shelf.`);
    else
      say('Selection cleared.');
  }
  // One movement function handles both drag-and-drop and tapping.
  // Swapping into an occupied mount moves its old CD to the freed mount.
  function moveDisc(id, dest) {
    if (!byId.has(id))
      return false;
    const source = slots.indexOf(id);
    const fromTray = loaded === id;
    if (dest === 'tray') {
      if (fromTray)
        return false;
      if (!isOpen) {
        say('Open the lid first, then insert your CD.');
        return false;
      }
      if (loaded) {
        say('There is already a CD inside. Return it to a shelf first.');
        return false;
      }
      if (source < 0)
        return false;
      slots[source] = null;
      loaded = id;
      trackIndex = 0;
      selected = null;
      loadTrack();
      render();
      say(`${byId.get(id).title} inserted. Close the lid and press PLAY.`);
      return true;
    }
    if (typeof dest === 'number' && dest >= 0 && dest < slots.length) {
      if (source === dest) {
        selected = null;
        render();
        return false;
      }
      if (fromTray && !isOpen) {
        say('Open the lid before removing the CD.');
        return false;
      }
      const existing = slots[dest];
      if (fromTray && existing) {
        const empty = slots.indexOf(null);
        if (empty < 0) {
          say('No shelf space is available.');
          return false;
        }
        slots[empty] = existing;
      }
      if (fromTray) {
        stop();
        loaded = null;
        trackIndex = 0;
        loadTrack();
        slots[dest] = id;
      }
      else if (source >= 0) {
        slots[source] = existing;
        slots[dest] = id;
      }
      else
        return false;
      selected = null;
      render();
      say(existing ? (fromTray ? `${byId.get(id).title} returned. The other CD moved to an empty shelf.` : `Swapped the two CDs on the wall.`) : `${byId.get(id).title} is back on shelf ${dest + 1}.`);
      return true;
    }
    return false;
  }

  // 05. PLAYBACK — HTML audio handles the actual music.
  async function playPause() {
    if (isOpen) {
      say('Close the CD lid before pressing PLAY.');
      return;
    }
    if (!loaded) {
      say('No CD yet. Press OPEN and choose a disc from the wall.');
      return;
    }
    if (!track()?.src) {
      say('This CD has no audio file yet. Add one in albums.js.');
      return;
    }
    if (!audio.paused) {
      playbackRequest++;
      audio.pause();
      say('Paused. Press PLAY to continue.');
      return;
    }
    const request = ++playbackRequest;
    try {
      if (audio.ended)
        audio.currentTime = 0;
      await audio.play();
      if (request !== playbackRequest)
        return;
      say(`Now playing: ${track().title} ♫`);
    }
    catch (err) {
      if (request === playbackRequest)
        say('Could not play this track. Check that the audio file exists and the path in albums.js is correct.');
    }
    updateDisplay();
  }
  // Previous/next wrap around within the currently inserted CD.
  function skip(dir) {
    if (!loaded || isOpen) {
      say('Insert a CD and close the lid first.');
      return;
    }
    const count = byId.get(loaded).tracks.length;
    if (!count)
      return;
    const wasPlaying = !audio.paused;
    if (dir < 0 && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    trackIndex = (trackIndex + dir + count) % count;
    loadTrack();
    say(`Track ${trackIndex + 1}: ${track()?.title}`);
    if (wasPlaying)
      playPause();
  }

  // 06. DRAG TARGETS — identify the tray or a numbered wall mount.
  function destination(el) {
    const h = el?.closest('[data-slot]');
    if (h)
      return Number(h.dataset.slot);
    return el?.closest('#tray') ? 'tray' : null;
  }
  function clearTargets() {
    document.querySelectorAll('.drop-target').forEach(el => el.classList.remove('drop-target'));
  }
  function targetAt(x, y) {
    const el = document.elementFromPoint(x, y);
    const dest = destination(el);
    return { dest, el: typeof dest === 'number' ? el.closest('[data-slot]') : dest === 'tray' ? tray : null };
  }

  // 07. CONFETTI — create falling particles, then remove them after the timer.
  function triggerConfetti(duration = 3000) {
    const burst = $('confettiBurst');
    if (!burst)
      return;
    clearTimeout(confettiTimer);
    burst.replaceChildren();
    const colors = ['#f4c542', '#ff7aa2', '#8cc5ff', '#a0d468', '#f7e1a0', '#b79ced', '#ffad60', '#ffffff'];
    const pieces = Math.max(90, Math.round(window.innerWidth / 10));
    for (let i = 0; i < pieces; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.opacity = String(.78 + Math.random() * .22);
      piece.style.width = `${6 + Math.random() * 8}px`;
      piece.style.height = `${10 + Math.random() * 12}px`;
      piece.style.animationDuration = `${2.2 + Math.random() * 1.3}s`;
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      piece.style.setProperty('--x-drift', `${(-18 + Math.random() * 36).toFixed(1)}vw`);
      piece.style.setProperty('--spin', `${Math.round((Math.random() > .5 ? 1 : -1) * (350 + Math.random() * 420))}deg`);
      piece.style.transform = `translate3d(0,-10vh,0) rotate(${Math.random() * 360}deg)`;
      burst.append(piece);
    }
    confettiTimer = setTimeout(() => burst.replaceChildren(), duration);
  }

  // 08. MOUSE, TOUCH AND KEYBOARD INTERACTION
  // A small movement threshold distinguishes a drag from a tap.
  let suppressClickUntil = 0;
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('.disc');
    if (!el || e.button !== 0 || drag)
      return;
    const id = el.dataset.disc;
    if (id === loaded && !isOpen)
      return;
    drag = { id, el, x: e.clientX, y: e.clientY, pointerId: e.pointerId, active: false };
    el.setPointerCapture?.(e.pointerId);
  });
  document.addEventListener('pointermove', e => {
    if (!drag || drag.pointerId !== e.pointerId)
      return;
    if (!drag.active && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7) {
      drag.active = true;
      drag.el.classList.add('dragging-source');
      const album = byId.get(drag.id);
      const label = document.createElement('span');
      label.className = 'held-title';
      label.textContent = album.title;
      ghost.replaceChildren(art(album), label);
      ghost.classList.add('active');
      ghost.style.width = `${Math.min(window.innerWidth * .45, 320, Math.max(130, drag.el.offsetWidth * 1.35))}px`;
    }
    if (drag.active) {
      e.preventDefault();
      ghost.style.left = `${e.clientX}px`;
      ghost.style.top = `${e.clientY}px`;
      ghost.classList.toggle('label-above', e.clientY + ghost.offsetWidth / 2 + 42 > window.innerHeight);
      clearTargets();
      targetAt(e.clientX, e.clientY).el?.classList.add('drop-target');
    }
  }, { passive: false });
  // Finish a drag, or return the CD to its original place if the drop is invalid.
  function endDrag(e, cancel = false) {
    if (!drag || drag.pointerId !== e.pointerId)
      return;
    const current = drag;
    drag = null;
    current.el.classList.remove('dragging-source');
    ghost.classList.remove('active');
    clearTargets();
    suppressClickUntil = performance.now() + 350;
    if (cancel)
      return;
    if (current.active) {
      const { dest } = targetAt(e.clientX, e.clientY);
      if (dest !== null)
        moveDisc(current.id, dest);
      else
        say('Drop the CD on the tray or a shelf. It has returned to its original place.');
    }
    else
      selectDisc(current.id);
  }
  document.addEventListener('pointerup', e => endDrag(e));
  document.addEventListener('pointercancel', e => endDrag(e, true));
  document.addEventListener('click', e => {
    const d = e.target.closest('.disc');
    if (d) {
      if (e.detail === 0)
        selectDisc(d.dataset.disc);
      return;
    }
    if (performance.now() < suppressClickUntil && e.detail !== 0)
      return;
    if (e.target.closest('#lid'))
      return;
    const dest = destination(e.target);
    if (selected && dest !== null)
      moveDisc(selected, dest);
    else if (dest === 'tray' && isOpen && !loaded)
      say('Select or drag a CD from the wall into the tray.');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      // Let the photo dialog handle Escape itself.
      if ($('photoModal').open) {
      return;
      }
      if (!$('letterModal').hidden) {
        closeLetter();
        return;
      }
      selected = null;
      render();
      say('Selection cleared.');
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-slot],#tray')) {
      e.preventDefault();
      if (selected)
        moveDisc(selected, destination(e.target));
    }
  });

  // 09. BOOMBOX BUTTONS — connect visible controls to player functions.
  $('eject').addEventListener('click', () => setOpen(!isOpen));
  lid.addEventListener('click', () => setOpen(!isOpen));
  $('play').addEventListener('click', playPause);
  $('stop').addEventListener('click', () => {
    stop();
    say(loaded ? 'Stopped. Press PLAY to start again.' : 'No disc inserted.');
  });
  $('prev').addEventListener('click', () => skip(-1));
  $('next').addEventListener('click', () => skip(1));

  // 10. AUDIO EVENTS — advance tracks and trigger the secret-CD surprise.
  audio.addEventListener('timeupdate', updateDisplay);
  audio.addEventListener('play', updateDisplay);
  audio.addEventListener('pause', updateDisplay);
  audio.addEventListener('loadedmetadata', updateDisplay);
  audio.addEventListener('ended', () => {
    if (!loaded || isOpen)
      return;
    const album = currentAlbum();
    const count = album.tracks.length;
    const isFinalTrack = trackIndex >= count - 1;
    if (!isFinalTrack) {
      trackIndex++;
      loadTrack();
      playPause();
      return;
    }
    if (album.secretConfetti)
      triggerConfetti(birthday.confettiDuration ?? 3000);
    if (repeat) {
      trackIndex = 0;
      loadTrack();
      say(album.secretConfetti ? 'The secret message finished — confetti! Replaying from the beginning. ♡' : `That’s the end of ${album.title}. Replaying from the start.`);
      playPause();
    }
    else {
      stop();
      say(album.secretConfetti ? 'The secret birthday message has ended — enjoy the confetti! ♡' : 'That’s the end of this CD. Choose another or play it again. ♡');
    }
  });
  audio.addEventListener('error', () => {
    if (loaded && audio.getAttribute('src'))
      say('Audio unavailable. Check the file path in albums.js.');
  });

  // 11. VOLUME AND REPEAT — save these preferences locally in the browser.
  function saveSettings() {
    try {
      localStorage.setItem('amina-listening-room-settings', JSON.stringify({ volume: audio.volume, repeat }));
    }
    catch {
    }
  }
  function setVolume(value) {
    audio.volume = Math.max(0, Math.min(1, value));
    if (audio.volume > 0)
      lastVolume = audio.volume;
    $('volume').value = Math.round(audio.volume * 100);
    $('volumeText').textContent = `${Math.round(audio.volume * 100)}%`;
    $('mute').setAttribute('aria-pressed', String(audio.volume === 0));
    $('mute').setAttribute('aria-label', audio.volume === 0 ? 'Unmute' : 'Mute');
    saveSettings();
  }
  function setRepeat(value) {
    repeat = value;
    $('repeat').setAttribute('aria-pressed', String(repeat));
    saveSettings();
  }
  try {
    const settings = JSON.parse(localStorage.getItem('amina-listening-room-settings'));
    if (settings) {
      repeat = !!settings.repeat;
      lastVolume = typeof settings.volume === 'number' && settings.volume > 0 ? settings.volume : .65;
      setVolume(typeof settings.volume === 'number' ? settings.volume : .65);
    }
    else
      setVolume(.65);
  }
  catch {
    setVolume(.65);
  }
  setRepeat(repeat);
  $('volume').addEventListener('input', e => setVolume(Number(e.target.value) / 100));
  $('mute').addEventListener('click', () => setVolume(audio.volume === 0 ? lastVolume : 0));
  $('repeat').addEventListener('click', () => {
    setRepeat(!repeat);
    say(repeat ? 'Repeat on: this CD will play again.' : 'Repeat off.');
  });

  // 12. HELP CARD — show/hide instructions without hiding the status.
  $('helpToggle').addEventListener('click', () => {
    const hidden = $('helpBody').hidden = !$('helpBody').hidden;
    $('helpToggle').textContent = hidden ? '+' : '−';
    $('helpToggle').setAttribute('aria-expanded', String(!hidden));
    $('helpToggle').setAttribute('aria-label', hidden ? 'Show instructions' : 'Hide instructions');
  });

  // 13. BIRTHDAY LETTER — open/close the overlay; restore button focus.
  function openLetter() {
    const modal = $('letterModal');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('closeLetter').focus();
  }
  function closeLetter() {
    const modal = $('letterModal');
    modal.hidden = true;
    document.body.style.overflow = '';
    $('openLetter').focus();
  }
  $('openLetter').addEventListener('click', openLetter);
  $('closeLetter').addEventListener('click', closeLetter);
  $('letterModal').addEventListener('click', e => {
    if (e.target.matches('[data-close-letter], .letter-modal'))
      closeLetter();
  });

  // 14. PHOTO FRAME — temporary local photo preview, never uploaded to a server.
  const photoUpload = $('photoUpload');
  if (photoUpload) {
    photoUpload.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file)
        return;
      const url = URL.createObjectURL(file);
      $('photoPreview').src = url;
      $('photoPreview').hidden = false;
      $('photoPlaceholder').hidden = true;
      say('Photo preview updated in the desk frame.');
    });
  }
  // Avoid a double action on a synthetic click after a drag. A fresh pointer click on a destination is allowed.
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('.disc'))
      suppressClickUntil = 0;
  }, true);


  // ============================================
  // 14.1 PHOTO LIGHTBOX
  // Opens the desk photograph in a larger window.
  // ============================================


  // References to the HTML elements

  const photoFrame = $('photoFrame');
  const photoModal = $('photoModal');
  const photoPreview = $('photoPreview');
  const enlargedPhoto = $('enlargedPhoto');


  // Open the enlarged photograph

  function openPhoto() {

      // If there is no photograph yet,
      // open the file selection window instead.

      if (photoPreview.hidden || !photoPreview.src) {
          $('photoUpload').click();
          return;
      }

      // Copy the current photograph into the lightbox.

      enlargedPhoto.src = photoPreview.src;
      enlargedPhoto.alt = photoPreview.alt;

      // Display the lightbox.

      photoModal.showModal();
  }


  // Close the enlarged photograph

  function closePhoto() {
      photoModal.close();
  }


  // Open when the photo frame is clicked.

  photoFrame.addEventListener('click', openPhoto);


  // Close when the × button is clicked.

  $('closePhoto').addEventListener('click', closePhoto);


  // Close when clicking outside the photograph.

  photoModal.addEventListener('click', (event) => {

      if (event.target === photoModal) {
          closePhoto();
      }

  });

  // 15. PERSONAL CONTENT — apply the editable settings on page load.
  // textContent prevents accidental HTML in the letter from becoming markup.
  function applyPersonalContent() {
    if (birthday.letter) {
      const letter = birthday.letter;
      $('letterTitle').textContent = letter.title;
      const body = document.querySelector('.letter-body');
      body.replaceChildren();
      for (const paragraph of letter.paragraphs) {
        const p = document.createElement('p');
        p.textContent = paragraph;
        body.append(p);
      }
      const signoff = document.createElement('p');
      signoff.className = 'letter-signoff';
      const signature = document.createElement('strong');
      signature.textContent = letter.signature;
      signoff.append(letter.closing + ' ', document.createElement('br'), signature);
      body.append(signoff);
    }
    if (birthday.photo) {
      $('photoPreview').src = birthday.photo;
      $('photoPreview').alt = birthday.photoAlt || 'Our photo';
      $('photoPreview').hidden = false;
      $('photoPlaceholder').hidden = true;
    }
  }
  // Start the website after all event listeners and settings are ready.
  applyPersonalContent();
  render();
})();
