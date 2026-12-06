(() => {
  'use strict';

  const CONFIG = {
    toName: 'Bảo Dung',
    signature: '— Ái Mừng',
    startKicker: 'Ái Mừng gửi riêng cho',
    startTitle: '{name}<br><em>có một điều</em><br>anh muốn nói',
    phrases: [
      ['BẢO DUNG ƠI'],
      ['CÓ ĐIỀU NÀY', 'ANH GIẤU LÂU RỒI'],
      ['MỖI NGÀY', 'ĐỀU NGHĨ VỀ EM'],
      ['ANH THÍCH EM', 'NHIỀU LẮM']
    ],
    captionAfterHeart: 'Ái Mừng gửi {name} 💌',
    letter: [
      'Anh không giỏi nói những lời hoa mỹ, nên anh làm món quà nhỏ này để nói thay anh một điều đã giấu từ lâu.',
      'Từ ngày có em, những ngày bình thường bỗng trở nên đáng nhớ. Anh hay cười vu vơ khi nghĩ đến em, hay chờ tin nhắn của em, và mong ngày mai đến thật nhanh chỉ để được gặp em.',
      'Anh không hứa sẽ hoàn hảo, nhưng anh hứa sẽ luôn chân thành, luôn ở bên và thương em bằng tất cả những gì anh có.'
    ],
    askKicker: 'Vậy nên…',
    askTitle: 'Làm người yêu anh nhé?',
    yesText: 'Đồng ý 💖',
    noText: 'Không',
    noTexts: [
      'Không',
      'Thật hả? 🥺',
      'Nghĩ lại đi mà',
      'Anh buồn đó',
      'Bấm nhầm rồi',
      'Đừng mà 😭',
      'Nút kia kìa 👉',
      'Hết đường chạy 😏'
    ],
    askHint: '(thử bấm “Không” xem 😜)',
    finalTitle: 'Cảm ơn {name} 💖',
    finalSub: 'Từ hôm nay, mình chính thức là của nhau rồi nhé. Anh sẽ thương em thật nhiều.',
    finalParticleText: ['YÊU EM', 'NHIỀU ♥'],
    photos: Array.from({ length: 18 }, (_, i) => `image/${i + 1}.jpg`),
    gallery: [
      { type: 'image', src: 'image/1.jpg', title: 'Khoảnh khắc đầu tiên', date: 'Kỷ niệm #01', caption: 'Nụ cười của Bảo Dung luôn là điều đẹp nhất trong mắt Ái Mừng.' },
      { type: 'image', src: 'image/2.jpg', title: 'Ánh mắt dịu dàng', date: 'Kỷ niệm #02', caption: 'Chỉ cần nhìn thấy em vui, mọi mệt mỏi đều tan biến hết.' },
      { type: 'image', src: 'image/3.jpg', title: 'Ngày bình yên', date: 'Kỷ niệm #03', caption: 'Những buổi chiều cùng nhau, giản dị mà ấm áp lạ thường.' },
      { type: 'image', src: 'image/4.jpg', title: 'Đi cùng nhau nhé', date: 'Kỷ niệm #04', caption: 'Mong sau này có thật nhiều chuyến đi và tấm hình chung của hai đứa.' },
      { type: 'image', src: 'image/5.jpg', title: 'Em là đặc biệt', date: 'Kỷ niệm #05', caption: 'Cảm ơn Bảo Dung đã bước vào cuộc sống của Ái Mừng.' },
      { type: 'image', src: 'image/6.jpg', title: 'Mãi bên nhau', date: 'Kỷ niệm #06', caption: 'Thương em thật nhiều, hôm nay và cả những ngày sau nữa.' },
      { type: 'image', src: 'image/7.jpg', title: 'Điều ngọt ngào nhất', date: 'Kỷ niệm #07', caption: 'Mỗi bức ảnh của em đều là một kỷ niệm anh muốn cất giữ thật kỹ.' },
      { type: 'image', src: 'image/8.jpg', title: 'Nắng đẹp vì có em', date: 'Kỷ niệm #08', caption: 'Ngày có Bảo Dung ở cạnh, trời lúc nào cũng trong xanh hơn.' },
      { type: 'image', src: 'image/9.jpg', title: 'Thương em từng chút', date: 'Kỷ niệm #09', caption: 'Chẳng cần gì cầu kỳ, chỉ cần bình yên nắm tay em đi qua từng ngày.' },
      { type: 'image', src: 'image/10.jpg', title: 'Khoảnh khắc rạng rỡ', date: 'Kỷ niệm #10', caption: 'Cứ mãi xinh đẹp, rạng rỡ và hạnh phúc như thế nhé em.' },
      { type: 'image', src: 'image/11.jpg', title: 'Chuyện của tụi mình', date: 'Kỷ niệm #11', caption: 'Từng khung hình đều ghi lại một phần thanh xuân đẹp nhất bên em.' },
      { type: 'image', src: 'image/12.jpg', title: 'Chỉ muốn nói yêu em', date: 'Kỷ niệm #12', caption: 'Có những điều không cần nói thành lời, chỉ cần nhìn nhau là hiểu.' },
      { type: 'image', src: 'image/13.jpg', title: 'Hạnh phúc giản đơn', date: 'Kỷ niệm #13', caption: 'Ở bên Bảo Dung, khoảnh khắc nào cũng đáng nhớ.' },
      { type: 'image', src: 'image/14.jpg', title: 'Trọn vẹn yêu thương', date: 'Kỷ niệm #14', caption: 'Ái Mừng gửi trọn thương nhớ này đến Bảo Dung.' },
      { type: 'image', src: 'image/15.jpg', title: 'Góc nhỏ bình yên', date: 'Kỷ niệm #15', caption: 'Dù bận rộn đến đâu, cuối ngày vẫn chỉ muốn tìm về bên em.' },
      { type: 'image', src: 'image/16.jpg', title: 'Nụ cười tỏa nắng', date: 'Kỷ niệm #16', caption: 'Chỉ mong nụ cười này sẽ luôn nở trên môi Bảo Dung mỗi ngày.' },
      { type: 'image', src: 'image/17.jpg', title: 'Lưu giữ thanh xuân', date: 'Kỷ niệm #17', caption: 'Thêm một tấm hình, thêm một mảnh ghép đẹp trong câu chuyện của tụi mình.' },
      { type: 'image', src: 'image/18.jpg', title: 'Cảm ơn vì đã đến', date: 'Kỷ niệm #18', caption: 'Có Bảo Dung bên cạnh là điều may mắn nhất của Ái Mừng.' },
      { type: 'video', src: 'video/video 1.mp4', title: 'Thước phim đầu tiên', date: 'Video #01', caption: 'Những giây phút sống động mà anh muốn xem đi xem lại mãi.' },
      { type: 'video', src: 'video/video 2.mp4', title: 'Khoảnh khắc đáng yêu', date: 'Video #02', caption: 'Nhìn em trong đoạn clip nhỏ này làm anh mỉm cười suốt cả ngày.' },
      { type: 'video', src: 'video/video 3.mp4', title: 'Kỷ niệm chuyển động', date: 'Video #03', caption: 'Từng nụ cười, từng ánh nhìn của Bảo Dung đều thật đáng trân trọng.' },
      { type: 'video', src: 'video/video 4.mp4', title: 'Đoạn phim của hai đứa', date: 'Video #04', caption: 'Mong sau này tụi mình sẽ quay thêm thật nhiều video hạnh phúc cùng nhau.' }
    ],
    wishes: [
      'Thương em nhiều',
      'Mong em luôn vui',
      'Em là điều đẹp nhất',
      'Cười lên nhé',
      'Nhớ em',
      'Chỉ cần có em',
      'Em là nhất',
      'Luôn bên em',
      'Bình yên khi có em'
    ],
    music: 'music/Maroon 5 - Sugar (Lyrics).mp3'
  };

  const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i;
  const FALLBACK_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="224" viewBox="0 0 200 224">'
    + '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0" stop-color="#ff9ab8"/><stop offset="1" stop-color="#ff2e7e"/>'
    + '</linearGradient></defs>'
    + '<rect width="200" height="224" fill="url(#g)"/>'
    + '<path d="M100 150 C40 108 54 62 82 62 C94 62 100 72 100 78 C100 72 106 62 118 62 C146 62 160 108 100 150Z" fill="#fff" opacity=".9"/>'
    + '</svg>'
  );

  const $ = (selector, root = document) => root.querySelector(selector);
  const rand = (min, max) => min + Math.random() * (max - min);
  const sleep = (seconds) => new Promise((resolve) => gsap.delayedCall(seconds, resolve));
  const formatName = (text) => text.replace(/\{name\}/g, CONFIG.toName);

  const isMobile = matchMedia('(max-width:700px)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let viewportW = innerWidth;
  let viewportH = innerHeight;

  const rainCanvas = $('#rain');
  const fxCanvas = $('#fx');
  const confettiCanvas = $('#confetti');

  function resizeCanvas(canvas) {
    canvas.width = viewportW * dpr;
    canvas.height = viewportH * dpr;
    canvas.style.width = `${viewportW}px`;
    canvas.style.height = `${viewportH}px`;
  }

  function createRainRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    const glyphs = '01♥ANHYÊUEM10<3♡';
    const palette = ['#ff2e7e', '#ff5c9a', '#d81b60', '#ff8fb8'];
    const fontSize = isMobile ? 15 : 17;
    let columns = 0;
    let drops = [];
    let colors = [];
    let elapsed = 0;

    function reset() {
      columns = Math.ceil(viewportW / fontSize);
      drops = Array.from({ length: columns }, () => rand(-viewportH / fontSize, 0));
      colors = Array.from({ length: columns }, () => palette[(Math.random() * palette.length) | 0]);
    }

    function update(dt) {
      elapsed += dt;
      if (elapsed < 0.045) return;
      elapsed = 0;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = 'rgba(7, 0, 12, 0.14)';
      ctx.fillRect(0, 0, viewportW, viewportH);
      ctx.font = `${fontSize}px "Courier New", monospace`;
      ctx.textBaseline = 'top';

      for (let i = 0; i < columns; i++) {
        const ch = glyphs[(Math.random() * glyphs.length) | 0];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle = '#ffe3ee';
        ctx.fillText(ch, x, y);
        ctx.fillStyle = colors[i];
        ctx.fillText(glyphs[(Math.random() * glyphs.length) | 0], x, y - fontSize);

        if (y > viewportH && Math.random() > 0.972) {
          drops[i] = rand(-12, 0);
        }
        drops[i] += 1;
      }
    }

    return { reset, update };
  }

  function createParticleField(canvas) {
    const ctx = canvas.getContext('2d');
    const count = isMobile ? 2700 : 4600;
    const palette = ['#ff3d7f', '#ff6f9c', '#ffc2d6'];
    const state = { sway: 0.8, beat: 1, scale: 1, ox: 0, oy: 0 };
    const pointer = { x: -9999, y: -9999 };
    let clock = 0;

    const particles = Array.from({ length: count }, () => ({
      x: rand(0, viewportW),
      y: rand(0, viewportH),
      vx: 0,
      vy: 0,
      tx: 0,
      ty: 0,
      tz: 0,
      f: 1,
      k: rand(0.05, 0.12),
      d: rand(0.8, 0.88),
      s: rand(0.9, 2.3),
      c: Math.random() < 0.5 ? 0 : Math.random() < 0.76 ? 1 : 2
    }));

    function updatePointer(event) {
      const point = event.touches ? event.touches[0] : event;
      if (point) {
        pointer.x = point.clientX;
        pointer.y = point.clientY;
      }
    }

    addEventListener('pointermove', updatePointer, { passive: true });
    addEventListener('pointerdown', updatePointer, { passive: true });
    addEventListener('pointerup', () => {
      if (isMobile) pointer.x = pointer.y = -9999;
    });
    addEventListener('pointerleave', () => {
      pointer.x = pointer.y = -9999;
    });

    function assignTargets(points) {
      const pool = points.slice();
      if (pool.length >= count) {
        for (let i = 0; i < count; i++) {
          const j = i + ((Math.random() * (pool.length - i)) | 0);
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
      } else {
        for (let i = pool.length - 1; i > 0; i--) {
          const j = (Math.random() * (i + 1)) | 0;
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
      }

      for (let i = 0; i < count; i++) {
        const pt = i < pool.length ? pool[i] : pool[(Math.random() * pool.length) | 0];
        const jitter = i < pool.length ? 0 : 1.6;
        const p = particles[i];
        p.tx = pt.x + (jitter ? rand(-jitter, jitter) : 0);
        p.ty = pt.y + (jitter ? rand(-jitter, jitter) : 0);
        p.tz = pt.z || 0;
      }
    }

    function sampleHeart() {
      const radius = Math.min(viewportW * 0.4, viewportH * 0.25, 270);
      const scale = radius / 16;
      const pts = [];

      for (let i = 0; i < 7000; i++) {
        const t = Math.random() * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const k = Math.pow(Math.random(), 0.38);
        pts.push({
          x: hx * k * scale,
          y: (-hy - 2.5) * k * scale,
          z: (Math.random() - 0.5) * radius * 0.75 * (1.12 - k)
        });
      }
      return pts;
    }

    function sampleText(lines) {
      const offscreen = document.createElement('canvas');
      offscreen.width = viewportW;
      offscreen.height = viewportH;
      const offCtx = offscreen.getContext('2d');
      const family = '"Be Vietnam Pro", "Segoe UI", Arial, sans-serif';

      offCtx.font = `900 100px ${family}`;
      const maxWidth = lines.reduce((acc, line) => Math.max(acc, offCtx.measureText(line).width), 1);
      const fontSize = Math.floor(Math.min(
        (viewportW * 0.88) / (maxWidth / 100),
        (viewportH * 0.5) / (lines.length * 1.2),
        isMobile ? viewportW * 0.5 : 230
      ));

      offCtx.font = `900 ${fontSize}px ${family}`;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.fillStyle = '#fff';

      const lineHeight = fontSize * 1.2;
      const startY = viewportH / 2 - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line, idx) => offCtx.fillText(line, viewportW / 2, startY + idx * lineHeight));

      const data = offCtx.getImageData(0, 0, viewportW, viewportH).data;
      const step = fontSize > 120 ? 4 : 3;
      const pts = [];

      for (let y = 0; y < viewportH; y += step) {
        for (let x = 0; x < viewportW; x += step) {
          if (data[(y * viewportW + x) * 4 + 3] > 140) {
            pts.push({
              x: x - viewportW / 2 + rand(-0.8, 0.8),
              y: y - viewportH / 2 + rand(-0.8, 0.8),
              z: 0
            });
          }
        }
      }
      return pts;
    }

    let currentTargetFn = () => assignTargets(sampleHeart());

    function toHeart() {
      currentTargetFn = () => assignTargets(sampleHeart());
      currentTargetFn();
    }

    function toText(lines) {
      currentTargetFn = () => assignTargets(sampleText(lines));
      currentTargetFn();
    }

    function scatter(power) {
      for (const p of particles) {
        const angle = rand(0, Math.PI * 2);
        const speed = power * rand(0.3, 1);
        p.vx += Math.cos(angle) * speed;
        p.vy += Math.sin(angle) * speed;
      }
    }

    function centerAll() {
      for (const p of particles) {
        p.x = viewportW / 2 + rand(-40, 40);
        p.y = viewportH / 2 + rand(-40, 40);
      }
    }

    function update(dt) {
      clock += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewportW, viewportH);

      const angle = Math.sin(clock * 0.8) * state.sway;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const beat = 1 + state.beat * 0.055 * Math.pow(Math.abs(Math.sin(clock * 2.8)), 14);
      const cx = viewportW / 2 + state.ox;
      const cy = viewportH / 2 + state.oy;
      const sc = state.scale * beat;
      const step60 = Math.min(dt * 60, 2.2);
      const repelRadius = isMobile ? 70 : 100;
      const repelR2 = repelRadius * repelRadius;

      for (const p of particles) {
        const rx = p.tx * cosA + p.tz * sinA;
        const rz = -p.tx * sinA + p.tz * cosA;
        const perspective = 1 / (1 - rz / 1100);
        const targetX = cx + rx * perspective * sc;
        const targetY = cy + p.ty * perspective * sc;

        p.vx = (p.vx + (targetX - p.x) * p.k * step60) * Math.pow(p.d, step60);
        p.vy = (p.vy + (targetY - p.y) * p.k * step60) * Math.pow(p.d, step60);

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < repelR2 && dist2 > 0.01) {
          const dist = Math.sqrt(dist2);
          const force = (1 - dist / repelRadius) * 3.2 * step60;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.x += p.vx * step60;
        p.y += p.vy * step60;
        p.f = perspective;
      }

      for (let colorIdx = 0; colorIdx < 3; colorIdx++) {
        ctx.fillStyle = palette[colorIdx];
        for (const p of particles) {
          if (p.c !== colorIdx) continue;
          const size = p.s * p.f;
          ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
        }
      }
    }

    return {
      state,
      pointer,
      toHeart,
      toText,
      scatter,
      centerAll,
      retarget: () => currentTargetFn(),
      update
    };
  }

  function createConfettiLayer(canvas) {
    const ctx = canvas.getContext('2d');
    const items = [];
    const palette = ['#ff2e7e', '#ff6b9d', '#ffc2d6', '#ffffff', '#ff4d6d', '#ffd166'];
    let raining = false;
    let rainTick = 0;

    function drawHeart(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(0, 0, -s * 0.5, 0, -s * 0.5, s * 0.3);
      ctx.bezierCurveTo(-s * 0.5, s * 0.6, 0, s * 0.8, 0, s);
      ctx.bezierCurveTo(0, s * 0.8, s * 0.5, s * 0.6, s * 0.5, s * 0.3);
      ctx.bezierCurveTo(s * 0.5, 0, 0, 0, 0, s * 0.3);
      ctx.fill();
    }

    function burst(x, y, amount, baseAngle, spread, power) {
      for (let i = 0; i < amount; i++) {
        const angle = baseAngle + rand(-spread, spread);
        const speed = rand(power * 0.4, power);
        items.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: rand(0, Math.PI * 2),
          vr: rand(-0.2, 0.2),
          s: rand(9, 20),
          color: palette[(Math.random() * palette.length) | 0],
          isHeart: Math.random() < 0.7
        });
      }
    }

    function update(dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewportW, viewportH);

      if (raining) {
        rainTick += dt;
        if (rainTick > 0.06) {
          rainTick = 0;
          burst(rand(0, viewportW), -20, 1, Math.PI / 2, 0.4, 3.5);
        }
      }

      const step = Math.min(dt * 60, 2.2);
      for (let i = items.length - 1; i >= 0; i--) {
        const p = items[i];
        p.vy += 0.22 * step;
        p.vx *= 0.992;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.r += p.vr * step;

        if (p.y > viewportH + 40) {
          items.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.color;
        if (p.isHeart) {
          drawHeart(p.s);
        } else {
          ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        }
        ctx.restore();
      }
    }

    return {
      burst,
      startRain: () => { raining = true; },
      update
    };
  }

  function createAudioController(src, buttonEl) {
    let audio = null;
    let initialized = false;
    let muted = false;
    let pausedForVideo = false;

    function syncIcon() {
      if (!audio) return;
      buttonEl.textContent = muted || audio.paused ? '🔇' : '🔊';
    }

    function init() {
      if (initialized || !src) return;
      initialized = true;

      audio = new Audio(encodeURI(src));
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;

      audio.addEventListener('error', () => {
        buttonEl.style.display = 'none';
        audio = null;
      });

      // Fallback in case a mobile browser ignores audio.loop
      audio.addEventListener('ended', () => {
        if (!audio || muted || pausedForVideo) return;
        audio.currentTime = 0;
        audio.play().catch(() => {});
      });

      buttonEl.style.display = 'flex';
      audio.play().then(() => {
        syncIcon();
        gsap.to(audio, { volume: 0.75, duration: 2.8 });
      }).catch(syncIcon);
    }

    function duckForVideo() {
      if (!audio || audio.paused || muted) return;
      pausedForVideo = true;
      gsap.killTweensOf(audio);
      audio.pause();
      syncIcon();
    }

    function resumeAfterVideo() {
      if (!audio || !pausedForVideo) return;
      pausedForVideo = false;
      if (muted) return;
      audio.volume = 0;
      audio.play().then(() => {
        syncIcon();
        gsap.to(audio, { volume: 0.75, duration: 1.2 });
      }).catch(() => {});
    }

    buttonEl.addEventListener('click', () => {
      if (!audio) return;
      if (audio.paused && !muted) {
        audio.volume = 0.75;
        audio.play().then(syncIcon).catch(() => {});
        return;
      }
      muted = !muted;
      audio.muted = muted;
      if (!muted && audio.paused && !pausedForVideo) {
        audio.volume = 0.75;
        audio.play().catch(() => {});
      }
      syncIcon();
    });

    return { init, duckForVideo, resumeAfterVideo };
  }

  function buildGalleryList() {
    const base = Array.isArray(CONFIG.gallery) ? CONFIG.gallery.slice() : [];
    const seen = new Set(base.map((entry) => (typeof entry === 'string' ? entry : entry.src)));

    (CONFIG.photos || []).forEach((entry) => {
      const src = typeof entry === 'string' ? entry : entry?.src;
      if (src && !seen.has(src)) {
        seen.add(src);
        base.push(entry);
      }
    });

    return base.map((entry, index) => {
      const item = typeof entry === 'string' ? { src: entry } : { ...entry };
      const type = item.type || (VIDEO_EXT_RE.test(item.src) ? 'video' : 'image');
      return {
        src: item.src || '',
        type,
        poster: item.poster || '',
        title: item.title || `Kỷ niệm #${index + 1}`,
        date: item.date || `Ái Mừng ♥ ${CONFIG.toName}`,
        caption: item.caption || `Khoảnh khắc đáng nhớ của Ái Mừng và ${CONFIG.toName}.`,
        likes: item.likes || 0
      };
    });
  }

  function createImageEl(src, alt = '') {
    const img = new Image();
    img.src = src ? encodeURI(src) : FALLBACK_SVG;
    img.alt = alt;
    img.draggable = false;
    img.decoding = 'async';
    img.onerror = () => {
      img.onerror = null;
      img.src = FALLBACK_SVG;
    };
    return img;
  }

  function createThumbEl(item) {
    if (item.type === 'video' && !item.poster) {
      const video = document.createElement('video');
      video.src = `${encodeURI(item.src)}#t=0.1`;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.onerror = () => video.replaceWith(createImageEl(FALLBACK_SVG));
      return video;
    }
    return createImageEl(item.type === 'video' ? item.poster : item.src, item.title);
  }

  const rain = createRainRenderer(rainCanvas);
  const particles = createParticleField(fxCanvas);
  const confetti = createConfettiLayer(confettiCanvas);
  const audio = createAudioController(CONFIG.music, $('#sound'));
  const galleryItems = buildGalleryList();

  function findGalleryIndex(src) {
    const idx = galleryItems.findIndex((item) => item.src === src);
    return idx >= 0 ? idx : 0;
  }

  const galleryModal = $('#galleryModal');
  const galGrid = $('#galGrid');
  const galTabs = $('#galTabs');
  const lightbox = $('#lightbox');
  const lbMediaWrap = $('#lbMediaWrap');
  const lbThumbs = $('#lbThumbs');
  const lbZoom = $('#lbZoom');

  let activeFilter = 'all';
  let activeIndex = 0;
  let isGalleryOpen = false;
  let isLightboxOpen = false;
  let activeVideo = null;

  function syncGalleryTabs() {
    $('#galleryCount').textContent = galleryItems.length;
    const imageCount = galleryItems.filter((item) => item.type === 'image').length;
    const videoCount = galleryItems.filter((item) => item.type === 'video').length;
    const labels = {
      all: `Tất cả (${galleryItems.length})`,
      image: `Ảnh (${imageCount})`,
      video: `Video (${videoCount})`
    };

    galTabs.querySelectorAll('.gal-tab').forEach((tab) => {
      const key = tab.dataset.filter;
      tab.textContent = labels[key] || key;
      tab.classList.toggle('active', key === activeFilter);
    });
  }

  function renderGallery(filter = activeFilter) {
    activeFilter = filter;
    syncGalleryTabs();
    galGrid.innerHTML = '';

    const visible = galleryItems
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => filter === 'all' || item.type === filter);

    if (!visible.length) {
      const empty = document.createElement('div');
      empty.className = 'gal-empty';
      empty.textContent = 'Chưa có kỷ niệm nào trong mục này.';
      galGrid.appendChild(empty);
      return;
    }

    visible.forEach(({ item, idx }) => {
      const card = document.createElement('article');
      card.className = 'gal-card';

      const thumb = document.createElement('div');
      thumb.className = 'gal-thumb';
      thumb.appendChild(createThumbEl(item));

      const numBadge = document.createElement('span');
      numBadge.className = 'gal-num';
      numBadge.textContent = `#${String(idx + 1).padStart(2, '0')}`;
      thumb.appendChild(numBadge);

      if (item.type === 'video') {
        const typeBadge = document.createElement('span');
        typeBadge.className = 'gal-type';
        typeBadge.textContent = 'VIDEO';

        const playIcon = document.createElement('div');
        playIcon.className = 'gal-play';
        playIcon.textContent = '▶';
        thumb.append(typeBadge, playIcon);
      }

      const foot = document.createElement('div');
      foot.className = 'gal-card-foot';
      const title = document.createElement('h3');
      title.className = 'gal-card-title';
      title.textContent = item.title;
      const sub = document.createElement('p');
      sub.className = 'gal-card-sub';
      sub.textContent = item.date;
      foot.append(title, sub);

      card.append(thumb, foot);
      card.addEventListener('click', () => openLightbox(idx));
      galGrid.appendChild(card);
    });

    gsap.fromTo(
      '.gal-card',
      { y: 22, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.035, ease: 'power2.out', clearProps: 'transform' }
    );
  }

  function openGallery() {
    audio.init();
    isGalleryOpen = true;
    renderGallery(activeFilter);
    galleryModal.setAttribute('aria-hidden', 'false');
    galleryModal.classList.add('on');
    gsap.fromTo(galleryModal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
    gsap.fromTo('.gal-panel', { y: 28, scale: 0.96 }, { y: 0, scale: 1, duration: 0.45, ease: 'power3.out' });
  }

  function closeGallery() {
    if (!isGalleryOpen) return;
    isGalleryOpen = false;
    galleryModal.setAttribute('aria-hidden', 'true');
    galleryModal.classList.remove('on');
    gsap.to(galleryModal, { autoAlpha: 0, duration: 0.28 });
  }

  function stopVideo() {
    if (!activeVideo) return;
    activeVideo.pause();
    activeVideo = null;
  }

  function renderLightboxThumbs() {
    lbThumbs.innerHTML = '';
    galleryItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lb-thumb${idx === activeIndex ? ' active' : ''}`;
      btn.title = item.title;
      btn.appendChild(createThumbEl(item));

      if (item.type === 'video') {
        const badge = document.createElement('span');
        badge.className = 'lb-thumb-v';
        badge.textContent = '▶';
        btn.appendChild(badge);
      }

      btn.addEventListener('click', () => openLightbox(idx));
      lbThumbs.appendChild(btn);
    });

    const activeThumb = lbThumbs.children[activeIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  function openLightbox(index) {
    if (!galleryItems.length) return;
    activeIndex = ((index % galleryItems.length) + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];

    stopVideo();
    lbMediaWrap.innerHTML = '';

    if (item.type === 'video') {
      lbZoom.style.display = 'none';
      const video = document.createElement('video');
      video.src = encodeURI(item.src);
      if (item.poster) video.poster = encodeURI(item.poster);
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;

      video.addEventListener('play', audio.duckForVideo);
      video.addEventListener('pause', audio.resumeAfterVideo);
      video.addEventListener('ended', audio.resumeAfterVideo);
      video.addEventListener('error', () => {
        audio.resumeAfterVideo();
        const fallback = document.createElement('div');
        fallback.className = 'lb-video-fallback';
        fallback.textContent = `Không thể phát video "${item.title}".`;
        lbMediaWrap.replaceChildren(fallback);
      });

      activeVideo = video;
      lbMediaWrap.appendChild(video);
    } else {
      audio.resumeAfterVideo();
      lbZoom.style.display = 'inline-flex';
      const img = createImageEl(item.src, item.title);
      img.addEventListener('click', () => img.classList.toggle('zoomed'));
      lbMediaWrap.appendChild(img);
    }

    $('#lbType').textContent = item.type === 'video' ? '🎬 Video' : '📷 Hình ảnh';
    $('#lbCount').textContent = `${activeIndex + 1} / ${galleryItems.length}`;
    $('#lbTitle').textContent = item.title;
    $('#lbDate').textContent = item.date;
    $('#lbCaption').textContent = item.caption;
    $('#lbLikes').textContent = item.likes;
    renderLightboxThumbs();

    if (!isLightboxOpen) {
      isLightboxOpen = true;
      lightbox.setAttribute('aria-hidden', 'false');
      lightbox.classList.add('on');
      gsap.fromTo(lightbox, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
      gsap.fromTo('.lb-shell', { y: 24, scale: 0.96 }, { y: 0, scale: 1, duration: 0.4, ease: 'power3.out' });
    } else {
      gsap.fromTo(lbMediaWrap, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.25 });
    }
  }

  function closeLightbox() {
    if (!isLightboxOpen) return;
    isLightboxOpen = false;
    stopVideo();
    audio.resumeAfterVideo();
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.classList.remove('on');
    gsap.to(lightbox, {
      autoAlpha: 0,
      duration: 0.25,
      onComplete: () => {
        lbMediaWrap.innerHTML = '';
      }
    });
  }

  function bindGalleryEvents() {
    syncGalleryTabs();
    $('#galleryBtn').addEventListener('click', openGallery);
    $('#openGalleryFinal').addEventListener('click', openGallery);
    $('#galClose').addEventListener('click', closeGallery);
    galleryModal.addEventListener('click', (e) => {
      if (e.target === galleryModal) closeGallery();
    });

    galTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.gal-tab');
      if (tab) renderGallery(tab.dataset.filter);
    });

    $('#lbClose').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    $('#lbPrev').addEventListener('click', () => openLightbox(activeIndex - 1));
    $('#lbNext').addEventListener('click', () => openLightbox(activeIndex + 1));

    lbZoom.addEventListener('click', () => {
      const img = lbMediaWrap.querySelector('img');
      if (img) img.classList.toggle('zoomed');
    });

    $('#lbHeart').addEventListener('click', (e) => {
      const item = galleryItems[activeIndex];
      if (!item) return;
      item.likes += 1;
      $('#lbLikes').textContent = item.likes;
      const rect = e.currentTarget.getBoundingClientRect();
      confetti.burst(rect.left + rect.width / 2, rect.top, 18, -Math.PI / 2, 0.9, 10);
      gsap.fromTo(e.currentTarget, { scale: 0.92 }, { scale: 1, duration: 0.35, ease: 'elastic.out(1, 0.4)' });
    });

    let touchStartX = 0;
    $('#lbStage').addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    $('#lbStage').addEventListener('touchend', (e) => {
      if (!isLightboxOpen) return;
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 48) {
        openLightbox(activeIndex + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });

    addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (isLightboxOpen) closeLightbox();
        else if (isGalleryOpen) closeGallery();
      } else if (isLightboxOpen && e.key === 'ArrowLeft') {
        openLightbox(activeIndex - 1);
      } else if (isLightboxOpen && e.key === 'ArrowRight') {
        openLightbox(activeIndex + 1);
      }
    });
  }

  function createMediaCard(src, className) {
    const idx = findGalleryIndex(src);
    const item = galleryItems[idx] || { src, type: VIDEO_EXT_RE.test(src) ? 'video' : 'image' };
    const card = document.createElement('div');
    card.className = className;
    card.title = 'Nhấn để xem chi tiết';
    card.appendChild(createThumbEl(item));

    if (item.type === 'video') {
      const badge = document.createElement('span');
      badge.className = 'media-badge';
      badge.textContent = '▶';
      card.appendChild(badge);
    }

    card.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.init();
      openLightbox(idx);
    });
    return card;
  }

  const floaters = $('#floaters');
  function spawnFloaters() {
    CONFIG.photos.forEach((src, i) => {
      const el = createMediaCard(src, 'fphoto');
      floaters.appendChild(el);

      const x = (i % 2 === 0 ? rand(0.02, 0.2) : rand(0.66, 0.84)) * viewportW;
      const y = rand(0.04, 0.5) * viewportH;
      const rot = rand(-14, 14);

      gsap.set(el, { x, y, rotation: rot, scale: 0.6 });
      gsap.to(el, { opacity: 0.92, scale: 1, duration: 1.2, delay: 0.2 * i, ease: 'back.out(1.6)' });
      gsap.to(el, {
        y: `+=${rand(18, 34) * (Math.random() < 0.5 ? -1 : 1)}`,
        x: `+=${rand(-16, 16)}`,
        rotation: rot + rand(-8, 8),
        duration: rand(3.5, 6),
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    });

    CONFIG.wishes.forEach((text, i) => {
      const el = document.createElement('div');
      el.className = 'wish';
      el.textContent = text;
      floaters.appendChild(el);

      const width = el.offsetWidth;
      const dur = rand(14, 26);
      gsap.set(el, { y: rand(0.03, 0.6) * viewportH });
      gsap.to(el, { opacity: rand(0.5, 0.95), duration: 1.5, delay: 0.4 * i });
      gsap.fromTo(el, { x: viewportW + 20 }, { x: -width - 20, duration: dur, ease: 'none', repeat: -1, delay: -rand(0, dur) });
    });
  }

  const scenes = {
    start: $('#start'),
    letter: $('#letter'),
    ask: $('#ask'),
    final: $('#final')
  };

  function toggleScene(el, visible, duration) {
    el.classList.toggle('on', visible);
    return gsap.to(el, { autoAlpha: visible ? 1 : 0, duration });
  }

  const heartPose = {
    center: { oy: -viewportH * 0.06, scale: 1 },
    top: { oy: -viewportH * 0.3, scale: 0.4 },
    ask: { oy: -viewportH * 0.2, scale: 0.68 }
  };

  async function showParticleText(lines, holdSeconds) {
    Object.assign(particles.state, { sway: 0, beat: 0, scale: 1, ox: 0, oy: 0 });
    particles.toText(lines);
    particles.scatter(9);
    await sleep(holdSeconds);
  }

  async function runIntro() {
    toggleScene(scenes.start, false, 0.5);
    $('#galleryBtn').classList.add('hidden');
    audio.init();
    particles.scatter(26);

    for (const num of [3, 2, 1]) {
      await showParticleText([String(num)], 0.95);
    }
    for (const phrase of CONFIG.phrases) {
      await showParticleText(phrase, 2.1);
    }

    particles.toHeart();
    particles.scatter(18);
    Object.assign(particles.state, heartPose.center);
    gsap.fromTo(particles.state, { sway: 0, beat: 0 }, { sway: 0.85, beat: 1, duration: 1.6 });

    const caption = $('#caption');
    caption.innerHTML = formatName(CONFIG.captionAfterHeart);
    gsap.fromTo(caption, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1.2, delay: 0.8, ease: 'power3.out' });

    spawnFloaters();
    $('#galleryBtn').classList.remove('hidden');
    await sleep(4.2);

    gsap.to(caption, { autoAlpha: 0, duration: 0.5 });
    gsap.to(particles.state, { oy: heartPose.top.oy, scale: heartPose.top.scale, duration: 1.5, ease: 'power3.inOut' });
    gsap.to(rainCanvas, { opacity: 0.28, duration: 1.5 });
    await sleep(0.9);
    await runLetterScene();
  }

  function runLetterScene() {
    return new Promise((resolve) => {
      const paper = $('#paper');
      const body = $('#letterBody');
      const sign = $('#letterSign');
      const nextBtn = $('#toAsk');
      const polaroids = $('#polaroids');

      polaroids.innerHTML = '';
      CONFIG.photos.slice(0, 2).forEach((src) => polaroids.appendChild(createMediaCard(src, 'pola')));
      if (!CONFIG.photos.length) polaroids.style.display = 'none';

      $('#letterTo').textContent = `Gửi ${CONFIG.toName},`;
      sign.textContent = CONFIG.signature;
      body.textContent = '';

      const textNode = document.createTextNode('');
      const caret = document.createElement('span');
      caret.className = 'cursor';
      body.append(textNode, caret);

      const fullLetter = CONFIG.letter.join('\n\n');
      toggleScene(scenes.letter, true, 0.3);

      gsap.fromTo(
        paper,
        { y: viewportH * 0.5, rotateX: 25, autoAlpha: 0, transformPerspective: 900 },
        { y: 0, rotateX: 0, autoAlpha: 1, duration: 1.3, ease: 'power4.out' }
      );
      gsap.fromTo(
        '.pola',
        { y: -30, autoAlpha: 0, scale: 0.7 },
        { y: (i) => (i ? 10 : 0), autoAlpha: 1, scale: 1, duration: 0.9, delay: 0.7, stagger: 0.25, ease: 'back.out(1.8)' }
      );

      const progress = { chars: 0 };
      const typingTween = gsap.to(progress, {
        chars: fullLetter.length,
        duration: Math.max(6, fullLetter.length * 0.05),
        ease: 'none',
        delay: 1.4,
        onUpdate() {
          textNode.nodeValue = fullLetter.slice(0, Math.round(progress.chars));
          paper.scrollTop = paper.scrollHeight;
        },
        onComplete() {
          caret.remove();
          gsap.to(sign, { opacity: 1, duration: 0.8 });
          nextBtn.style.visibility = 'visible';
          gsap.to(nextBtn, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.3,
            onUpdate() {
              paper.scrollTop = paper.scrollHeight;
            }
          });
        }
      });

      paper.addEventListener('click', (e) => {
        if (e.target === nextBtn || e.target.closest('.pola')) return;
        if (typingTween.progress() < 1) typingTween.progress(1);
      });

      nextBtn.addEventListener('click', () => {
        toggleScene(scenes.letter, false, 0.8);
        gsap.to(paper, { y: -40, duration: 0.8 });
        resolve();
      }, { once: true });
    });
  }

  function runAskScene() {
    const title = $('#askTitle');
    title.innerHTML = '';

    formatName(CONFIG.askTitle).split(' ').forEach((word) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'w';
      [...word].forEach((ch) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'c';
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
      });
      title.appendChild(wordSpan);
      title.appendChild(document.createTextNode(' '));
    });

    $('#askKicker').textContent = CONFIG.askKicker;
    $('#askHint').textContent = CONFIG.askHint;

    const yesBtn = $('#yes');
    const noBtn = $('#no');
    yesBtn.textContent = CONFIG.yesText;
    noBtn.textContent = CONFIG.noText;

    gsap.to(particles.state, { oy: heartPose.ask.oy, scale: heartPose.ask.scale, duration: 1.4, ease: 'power3.inOut' });
    gsap.to(rainCanvas, { opacity: 0.45, duration: 1.2 });
    toggleScene(scenes.ask, true, 0.4);

    gsap.from('#askKicker', { y: 20, opacity: 0, duration: 0.8, delay: 0.5 });
    gsap.from('.ask-title .c', { y: 40, rotateX: -80, opacity: 0, duration: 0.9, stagger: 0.035, delay: 0.7, ease: 'back.out(2)' });
    gsap.from('#btns .btn', { y: 30, opacity: 0, duration: 0.8, stagger: 0.15, delay: 1.8, ease: 'power3.out' });
    gsap.from('#askHint', { opacity: 0, duration: 1, delay: 2.4 });

    let dodgeCount = 0;
    function dodge(event) {
      if (event?.cancelable) event.preventDefault();
      dodgeCount += 1;

      const initialRect = noBtn.getBoundingClientRect();
      if (noBtn.style.position !== 'fixed') {
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${initialRect.left}px`;
        noBtn.style.top = `${initialRect.top}px`;
        noBtn.style.margin = '0';
      }

      noBtn.textContent = CONFIG.noTexts[Math.min(dodgeCount, CONFIG.noTexts.length - 1)];
      const noRect = noBtn.getBoundingClientRect();
      const yesRect = yesBtn.getBoundingClientRect();

      let nextX = initialRect.left;
      let nextY = initialRect.top;
      for (let attempt = 0; attempt < 40; attempt++) {
        const x = rand(12, viewportW - noRect.width - 12);
        const y = rand(viewportH * 0.3, viewportH - noRect.height - 16);
        const clearOfYes = x + noRect.width < yesRect.left - 20
          || x > yesRect.right + 20
          || y + noRect.height < yesRect.top - 20
          || y > yesRect.bottom + 20;
        const ptrX = particles.pointer.x < 0 ? -999 : particles.pointer.x;
        const clearOfPtr = Math.hypot(x + noRect.width / 2 - ptrX, y + noRect.height / 2 - particles.pointer.y) > 130;

        if (clearOfYes && clearOfPtr) {
          nextX = x;
          nextY = y;
          break;
        }
      }

      gsap.to(noBtn, { left: nextX, top: nextY, duration: 0.45, ease: 'back.out(1.7)' });
      gsap.to(noBtn, { scale: Math.max(0.55, 1 - dodgeCount * 0.05), duration: 0.3 });
      gsap.to(yesBtn, { scale: Math.min(2.1, 1 + dodgeCount * 0.13), duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    }

    noBtn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') dodge(e);
    });
    noBtn.addEventListener('pointerdown', dodge);
    noBtn.addEventListener('click', dodge);
    noBtn.addEventListener('touchstart', dodge, { passive: false });
    yesBtn.addEventListener('click', runFinalScene, { once: true });
  }

  async function runFinalScene() {
    toggleScene(scenes.ask, false, 0.5);
    gsap.to('#no', { autoAlpha: 0, duration: 0.2 });
    gsap.to(rainCanvas, { opacity: 0.6, duration: 1 });

    confetti.burst(viewportW / 2, viewportH * 0.62, 90, -Math.PI / 2, 1.2, 17);
    confetti.burst(0, viewportH * 0.8, 70, -Math.PI / 3, 0.5, 20);
    confetti.burst(viewportW, viewportH * 0.8, 70, (-2 * Math.PI) / 3, 0.5, 20);
    particles.scatter(32);

    await sleep(0.5);
    await showParticleText(CONFIG.finalParticleText, 3.4);

    particles.toHeart();
    particles.scatter(14);
    Object.assign(particles.state, { oy: -viewportH * 0.14, scale: 0.85 });
    gsap.fromTo(particles.state, { sway: 0, beat: 0 }, { sway: 0.9, beat: 1, duration: 1.4 });

    confetti.startRain();
    confetti.burst(viewportW / 2, viewportH * 0.55, 120, -Math.PI / 2, 1.4, 18);

    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    $('#finalTitle').innerHTML = formatName(CONFIG.finalTitle);
    $('#finalSub').textContent = CONFIG.finalSub;
    $('#finalDate').textContent = `💞 Ngày ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} – bắt đầu của chúng mình`;

    toggleScene(scenes.final, true, 0.6);
    gsap.from('#final > *', { y: 30, opacity: 0, duration: 0.9, stagger: 0.18, delay: 0.3, ease: 'power3.out' });
  }

  function handleResize() {
    viewportW = innerWidth;
    viewportH = innerHeight;
    [rainCanvas, fxCanvas, confettiCanvas].forEach(resizeCanvas);
    rain.reset();
    particles.retarget();
  }

  async function bootstrap() {
    [rainCanvas, fxCanvas, confettiCanvas].forEach(resizeCanvas);
    rain.reset();
    bindGalleryEvents();

    gsap.ticker.add(() => {
      const dt = Math.min(gsap.ticker.deltaRatio(60) / 60, 0.05);
      rain.update(dt);
      particles.update(dt);
      confetti.update(dt);
    });

    let resizeTimer;
    addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(handleResize, 150);
    });

    $('#startKicker').textContent = CONFIG.startKicker;
    $('#startTitle').innerHTML = formatName(CONFIG.startTitle);

    Object.assign(particles.state, { sway: 0.8, beat: 1, scale: 1, ox: 0, oy: -viewportH * 0.17 });
    particles.toHeart();
    particles.centerAll();
    particles.scatter(20);

    toggleScene(scenes.start, true, 1.2);
    gsap.from('#startTitle, #startKicker, #startBtn, #start .tiny', {
      y: 26,
      opacity: 0,
      duration: 1,
      stagger: 0.18,
      delay: 0.4,
      ease: 'power3.out'
    });

    try {
      await Promise.race([document.fonts.load('900 40px "Be Vietnam Pro"'), sleep(2)]);
    } catch {
      // Proceed with fallback system font if Google Fonts takes too long
    }

    $('#startBtn').addEventListener('click', () => {
      $('#startBtn').disabled = true;
      runIntro().then(runAskScene);
    }, { once: true });

    $('#replay').addEventListener('click', () => location.reload());
  }

  bootstrap();
})();
