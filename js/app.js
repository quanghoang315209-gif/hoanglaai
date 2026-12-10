(function () {
  const cosmosScenes = [
    "scene-intro",
    "scene-calendar",
    "scene-cake",
    "scene-fireworks",
    "scene-gallery"
  ];

  function showMainPage(pageId) {
    const lockPage = document.getElementById("page-lock");
    const clockPage = document.getElementById("page-clock");
    const cosmosShell = document.getElementById("cosmos-shell");

    lockPage.classList.toggle("active", pageId === "page-lock");
    clockPage.classList.toggle("active", pageId === "page-clock");
    cosmosShell.classList.toggle("hidden", pageId !== "cosmos-shell");
  }

  function showCosmosScene(sceneId) {
    cosmosScenes.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("active", id === sceneId);
    });
  }

  function setupAudio() {
    const audio = document.getElementById("backgroundMusic");
    const toggle = document.getElementById("musicToggle");
    const introSrc = window.BIRTHDAY_CONFIG.audioSrc;
    const loopSrc = window.BIRTHDAY_CONFIG.audioLoopSrc;
    if (!introSrc) return;

    let available = true;
    let isMutedByUser = false;

    audio.src = introSrc;
    audio.loop = !loopSrc;

    audio.addEventListener("ended", () => {
      if (!available || !loopSrc) return;
      if (!audio.src.includes(loopSrc)) {
        audio.src = loopSrc;
        audio.loop = true;
        if (!isMutedByUser) {
          audio.play().catch(() => {});
        }
      }
    });

    audio.addEventListener("error", () => {
      available = false;
      toggle.classList.add("hidden");
    });

    toggle.addEventListener("click", () => {
      if (!available) return;
      if (audio.paused) {
        isMutedByUser = false;
        audio.play().catch(() => {});
        toggle.innerHTML = '<i class="fa-solid fa-music"></i>';
      } else {
        isMutedByUser = true;
        audio.pause();
        toggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
      }
    });

    return {
      tryPlayFromStart() {
        if (!available) return;
        isMutedByUser = false;
        audio.src = introSrc;
        audio.loop = !loopSrc;
        try {
          audio.currentTime = 0;
        } catch (_) {}
        audio
          .play()
          .then(() => {
            toggle.classList.remove("hidden");
            toggle.innerHTML = '<i class="fa-solid fa-music"></i>';
          })
          .catch(() => {});
      }
    };
  }

  function init() {
    const audioCtrl = setupAudio();

    function startInnerExperience() {
      showMainPage("cosmos-shell");
      window.CosmosBg.startBackground();

      showCosmosScene("scene-intro");
      window.CosmosBg.startIntro(() => {
        showCosmosScene("scene-calendar");
        window.CosmicStages.mountCalendar(() => {
          showCosmosScene("scene-cake");
          window.CosmicStages.mountCake(() => {
            showCosmosScene("scene-fireworks");
            window.FireworksShow.start(() => {
              showCosmosScene("scene-gallery");
              window.Gallery3D.start(() => {
                window.CosmosBg.stopBackground();
                window.PasscodeScreen.reset();
                showMainPage("page-lock");
              });
            });
          });
        });
      });
    }

    window.PasscodeScreen.mount(() => {
      if (audioCtrl) audioCtrl.tryPlayFromStart();
      showMainPage("page-clock");
      window.ClockIntro.start(() => {
        startInnerExperience();
      });
    });

    showMainPage("page-lock");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
