<script>
  /* 1. DIRISHA LA PICHA */
  const kaziPicha = {
    'frameless': {
      kichwa: 'Milango ya Frameless',
      picha: ['image/Milango-ya-frameless1.png', 'image/Milango-ya-frameless2.png', 'image/Milango-ya-frameless3.png']
    },
    'partition': {
      kichwa: 'Partition za Maofisi',
      picha: ['image/Partition-za-maofisi1.png', 'image/Partition-za-maofisi2.png', 'image/Partition-za-maofisi3.png']
    },
    'milango-alum': {
      kichwa: 'Milango ya Aluminium',
      picha: ['image/jose1.png', 'image/background1.png']
    },
    'madirisha-alum': {
      kichwa: 'Madirisha ya Aluminium',
      picha: ['image/Madirisha-ya-aluminium.png', 'image/Madirisha-ya-aluminium1.png.jpeg']
    }
  };

  function funguaPicha(aina) {
    const data = kaziPicha[aina];
    if (!data) return;

    document.getElementById('modalKichwa').textContent = data.kichwa;

    const ujumbe = encodeURIComponent("Habari Lamarr Group, nimeona sampuli za " + data.kichwa + " kwenye website yenu, nahitaji makadirio.");
    document.getElementById('modalWhatsApp').href = "https://wa.me/255767332634?text=" + ujumbe;

    const grid = document.getElementById('modalPichaZote');
    grid.innerHTML = '';
    data.picha.forEach(function (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = data.kichwa;
      grid.appendChild(img);
    });

    document.getElementById('pichaModal').style.display = 'flex';
  }

  function fungaModal() {
    document.getElementById('pichaModal').style.display = 'none';
  }

  function fungaModalNje(e) {
    if (e.target.id === 'pichaModal') fungaModal();
  }

  /* 2. MANENO YANAYOJIANDIKA */
  (function () {
    function tayarisha(el) {
      var maneno = el.textContent.trim().split(/\s+/);
      el.setAttribute("aria-label", maneno.join(" "));
      el.textContent = "";
      var herufi = [];

      maneno.forEach(function (w, i) {
        var n = document.createElement("span");
        n.className = "neno";
        n.setAttribute("aria-hidden", "true");
        w.split("").forEach(function (c) {
          var s = document.createElement("span");
          s.className = "herufi";
          s.textContent = c;
          n.appendChild(s);
          herufi.push(s);
        });
        el.appendChild(n);
        if (i < maneno.length - 1) el.appendChild(document.createTextNode(" "));
      });
      el._herufi = herufi;
    }

    function andika(el) {
      var kasi = el.matches("h1, h2") ? 60 : 25;
      return new Promise(function (tayari) {
        var h = el._herufi, i = 0, kabla = null;
        (function hatua() {
          if (kabla) kabla.classList.remove("sasa");
          if (i >= h.length) { tayari(); return; }
          h[i].classList.add("on", "sasa");
          kabla = h[i];
          i++;
          setTimeout(hatua, kasi);
        })();
      });
    }

    function andikaKwaMpangilio(orodha) {
      return orodha.reduce(function (p, e) {
        return p.then(function () { return andika(e); });
      }, Promise.resolve());
    }

    document.querySelectorAll("[data-andika]").forEach(tayarisha);

    function endesha(ukurasa) {
      var juu = Array.from(ukurasa.querySelectorAll("[data-andika]"))
        .filter(function (e) { return !e.closest(".kadi"); });

      andikaKwaMpangilio(juu).then(function () {
        ukurasa.querySelectorAll(".kadi").forEach(function (k) {
          andikaKwaMpangilio(Array.from(k.querySelectorAll("[data-andika]")));
        });
      });
    }

    var mtazamaji = new IntersectionObserver(function (orodha) {
      orodha.forEach(function (o) {
        if (o.isIntersecting) {
          mtazamaji.unobserve(o.target);
          endesha(o.target);
        }
      });
    }, { threshold: 0.05 });

    document.querySelectorAll(".ukurasa").forEach(function (u) {
      mtazamaji.observe(u);
    });
  })();
</script>

</body>
</html>