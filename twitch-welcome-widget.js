document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const client = new StreamerbotClient({
    host: params.get("host") || "127.0.0.1",
    port: parseInt(params.get("port") || 8080, 10),
    endpoint: params.get("endpoint") || "/",
    password: params.get("password") || "",
    autoReconnect: true,
    immediate: true,
    onConnect: () => {
      console.log("✅ Streamer.bot verbunden!");
    },
    onDisconnect: () => {
      console.warn("⚠️ Streamer.bot getrennt - versuche Reconnect...");
    },
    onError: () => {
      console.error("❌ Streamer.bot Verbindungsfehler!");
    },
  });

  function sanitize(s) {
    const zeroNumber = 0;
    const fontTextWidth = 60;

    const textSlice =
      s.length > fontTextWidth
        ? s.slice(zeroNumber, fontTextWidth).trim() + "..."
        : s;

    return textSlice;
  }

  let twitchUserProfileImageId = null ?? "";
  let twitchUserProfileImageExt = null ?? "";
  let twitchUserName = null ?? "";
  let isAnimation = false;
  let resizeObserver = null;

  client.on("Misc.GlobalVariableUpdated", ({ data }) => {
    if (!data || !data.name) {
      console.warn("⚠️ Event ohne data empfangen:", data);
      return;
    }

    const nameVar = data.name;
    const value = data.newValue || "";

    console.log(`📡 Global Variable Updated: ${nameVar} = ${value}`);

    switch (nameVar) {
      case "targetUserProfileImageId_FirstWords_GlobalVar":
        if (twitchUserProfileImageId !== value) {
          twitchUserProfileImageId = value;
          isAnimation = true;
          console.log(`✅ ImageId updated: ${value}`);
        }
        break;

      case "targetUserProfileImageExt_FirstWords_GlobalVar":
        if (twitchUserProfileImageExt !== value) {
          twitchUserProfileImageExt = value || "png";
          isAnimation = true;
          console.log(`✅ ImageExt updated: ${value}`);
        }
        break;

      case "targetUserName_FirstWords_GlobalVar":
        if (twitchUserName !== value) {
          twitchUserName = sanitize(value);
          isAnimation = true;
          console.log(`✅ UserName updated: ${value}`);
        }
        break;

      default:
        break;
    }

    if (isAnimation && twitchUserProfileImageId && twitchUserName) {
      console.log(`🎬 Starte Welcome-Animation für ${twitchUserName}...`);
      welcomeAnimationToken();
      isAnimation = false;
    }
  });

  const html = document.documentElement;
  const head = document.head;
  const body = document.body;

  const fontFamilyVar = "--font-family-var";
  const robotoBold = getComputedStyle(html)
    .getPropertyValue(fontFamilyVar)
    .trim();

  const copy = "copy";
  const dragstart = "dragstart";
  const keydown = "keydown";
  const select = "select";

  const none = "none";
  const def = "default";

  const hidden = "hidden";
  const visible = "visible";
  const zero = 0;
  const one = 1;

  (function bodyToken() {
    const eventArray = [copy, dragstart, keydown, select];

    eventArray.forEach((event) => {
      if (!event) return;

      body.addEventListener(event, (e) => e.preventDefault());
    });

    if (robotoBold) {
      Object.assign(body.style, {
        fontFamily: robotoBold,
        webkitUserSelect: none,
        userSelect: none,
        cursor: def,
        pointerEvents: none,
      });
    }
  })();

  function styleData() {
    const cssAnimationTransitionTime =
      getComputedStyle(html)
        .getPropertyValue("--animation-transition-time")
        .trim() || "1500ms";
    const cssAnimationTransitionProperty =
      getComputedStyle(html)
        .getPropertyValue("--animation-transition-property")
        .trim() || "cubic-bezier(0.445, 0.05, 0.55, 0.95)";
    const cssAnimationProperty =
      getComputedStyle(html).getPropertyValue("--animation-property").trim() ||
      "forwards";

    const styleData = `
@import url("twitch-welcome-widget.css");

.twitch-user-image[alt="${twitchUserName}"] {
  background: rgba(0, 0, 0, 0) !important;
  display: flex !important;
  align-items: center !important;
  align-content: center !important;
  justify-items: center !important;
  justify-content: center !important;
  text-align: center !important;
  font-size: 20px !important;
  color: rgba(0, 0, 0, 0) !important;
  text-decoration: none !important;
}

.slide-bottom-top-in {
  animation: slide-bottom-top-in ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty}
    ${cssAnimationProperty};
  transition: animation ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty};
}

@keyframes slide-bottom-top-in {
  0% {
    transform: translateY(500px) rotate(-360deg);
    visibility: hidden;
    opacity: 0;
  }

  100% {
    transform: translateY(0px) rotate(0deg);
    visibility: visible;
    opacity: 1;
  }
}

.slide-top-bottom-out {
  animation: slide-top-bottom-out ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty}
    ${cssAnimationProperty};
  transition: animation ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty};
}

@keyframes slide-top-bottom-out {
  0% {
    transform: translateY(0px) rotate(0deg);
    visibility: visible;
    opacity: 1;
  }

  100% {
    transform: translateY(500px) rotate(-360deg);
    visibility: hidden;
    opacity: 0;
  }
}

.slide-left-right-in {
  animation: slide-left-right-in ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty}
    ${cssAnimationProperty};
  transition: animation ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty};
}

@keyframes slide-left-right-in {
  0% {
    transform: translateX(-800px);
    visibility: hidden;
    opacity: 0;
  }

  50% {
    visibility: hidden;
    opacity: 0;
  }

  100% {
    transform: translateX(0px);
    visibility: visible;
    opacity: 1;
  }
}

.slide-right-left-out {
  animation: slide-right-left-out ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty}
    ${cssAnimationProperty};
  transition: animation ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty};
}

@keyframes slide-right-left-out {
  0% {
    transform: translateX(0px);
    visibility: visible;
    opacity: 1;
  }

  50% {
    visibility: hidden;
    opacity: 0;
  }

  100% {
    transform: translateX(-800px);
    visibility: hidden;
    opacity: 0;
  }
}

.underline-slide-in {
  position: relative;
}

.underline-slide-in::after {
  content: "";
  background-color: rgb(255, 255, 255);
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  transform: scaleX(0);
  transform-origin: center;
  animation: underline-slide-in ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty}
    ${cssAnimationProperty};
  transition: animation ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty};
}

@keyframes underline-slide-in {
  0% {
    transform: scaleX(0);
  }

  100% {
    transform: scaleX(1);
  }
}

.underline-slide-out {
  position: relative;
}

.underline-slide-out::after {
  content: "";
  background-color: rgb(255, 255, 255);
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  transform: scaleX(1);
  transform-origin: center;
  animation: underline-slide-out ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty}
    ${cssAnimationProperty};
  transition: animation ${cssAnimationTransitionTime} ${cssAnimationTransitionProperty};
}

@keyframes underline-slide-out {
  0% {
    transform: scaleX(1);
  }

  100% {
    transform: scaleX(0);
  }
}
    `;

    return styleData;
  }

  (function styleToken() {
    const style = document.querySelector("style");

    if (head && style) style.innerHTML = styleData();
  })();

  const get = (id) =>
    document.getElementById(id) || document.querySelector("#" + id);

  const twitchWcWidgetMainDiv = get("twitchWelcomeWidgetMainContainerId");
  const twitchWcWidgetSubDiv = get("twitchWelcomeWidgetSubContainerId");

  const twitchUserImageDiv = get("twitchUserImageContainerId");
  const backgroundImageDiv = get("backgroundImageContainerId");
  const twitchUserImage = get("twitchUserImageId");
  if (twitchUserImageDiv && backgroundImageDiv && twitchUserImage) {
    twitchUserImage.setAttribute("src", "");
    twitchUserImage.setAttribute("alt", "");
  }

  const twitchUserWcDiv = get("twitchUserWelcomeContainerId");
  const twitchUserWelcome = get("twitchUserWelcomeId");
  if (twitchUserWcDiv && twitchUserWelcome) {
    twitchUserWelcome.innerText = "";
  }

  function hiddenElToken() {
    const elementArray = [backgroundImageDiv, twitchUserWelcome].filter(
      Boolean,
    );

    elementArray.forEach((element) => {
      if (!element) return;

      element.style.visibility = hidden;
      element.style.opacity = zero;
    });
  }
  hiddenElToken();

  function calculateDynamicFontSize(text) {
    if (!text) return 80;

    const textLength = text.length;

    let fontSize;

    if (textLength <= 10) {
      fontSize = 80;
    } else if (textLength <= 15) {
      fontSize = 70;
    } else if (textLength <= 20) {
      fontSize = 60;
    } else if (textLength <= 25) {
      fontSize = 50;
    } else if (textLength <= 30) {
      fontSize = 45;
    } else {
      fontSize = 40;
    }

    console.log(
      `📏 Font-Size für "${text}" (${textLength} Zeichen): ${fontSize}px`,
    );
    return fontSize;
  }

  function adjustFontSize() {
    if (resizeObserver) {
      resizeObserver.disconnect();
    }

    const welcomeText = twitchUserWelcome.textContent || "";
    let baseFontSize = calculateDynamicFontSize(welcomeText);

    resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const containerWidth = entry.contentRect.width;
        const containerHeight = entry.contentRect.height;

        let basedOnWidth = containerWidth * 0.04;
        let basedOnHeight = containerHeight * 0.35;
        let responsiveSize = Math.min(basedOnWidth, basedOnHeight);
        let finalSize = Math.min(baseFontSize, responsiveSize);

        finalSize = Math.max(16, Math.min(80, finalSize));

        twitchUserWelcome.style.fontSize = finalSize + "px";

        console.log(
          `🔤 Final Font-Size: ${finalSize}px (base: ${baseFontSize}px, responsive: ${responsiveSize.toFixed(1)}px)`,
        );
      }
    });

    resizeObserver.observe(twitchUserWelcome);
  }

  function twitchPropertyToken() {
    const cssBackgroundColor = getComputedStyle(html).getPropertyValue(
      "--background-color-var",
    );

    const aspectRatio = 300;

    // NEU: Extension dynamisch verwenden, Fallback auf "png"
    const ext = twitchUserProfileImageExt || "png";
    const twitchProfileImageUrl = `https://static-cdn.jtvnw.net/jtv_user_pictures/${twitchUserProfileImageId}-profile_image-${aspectRatio}x${aspectRatio}.${ext}`;

    console.log(`🖼️ Profilbild URL: ${twitchProfileImageUrl}`);

    const elementBoolArray = [
      twitchWcWidgetMainDiv,
      twitchWcWidgetSubDiv,
      twitchUserImageDiv,
      backgroundImageDiv,
      twitchUserImage,
      twitchUserWcDiv,
      twitchUserWelcome,
    ];

    const welcomeTextData = {
      welcome0: "Willkommen",
      welcome1: "Moin",
      welcome2: "Hey",
      welcome3: "Hi",
      welcome4: "Moin Moin",
      welcome5: "Hallo",
    };

    const welcomeChatTxtData = {
      wcChatTxt0: "wie gehst dir denn so?",
      wcChatTxt1: "wie gehst?",
      wcChatTxt2: "was geht bei dir?",
      wcChatTxt3: "was geht?",
      wcChatTxt4: "was machst du denn so?",
      wcChatTxt5: "",
    };

    function welcomeTextDataRandom() {
      const values = Object.values(welcomeTextData);
      const randomIndex = Math.floor(Math.random() * values.length);

      return values[randomIndex];
    }

    function welcomeChatTxtDataRandom() {
      const values = Object.values(welcomeChatTxtData);
      const randomIndex = Math.floor(Math.random() * values.length);

      return values[randomIndex];
    }

    const welcomeText = welcomeTextDataRandom();
    const welcomeChat = welcomeChatTxtDataRandom();

    const elementArray = [backgroundImageDiv, twitchUserWelcome].filter(
      Boolean,
    );

    elementArray.forEach((element) => {
      if (!element) return;

      element.style.background = cssBackgroundColor;
    });

    elementBoolArray.forEach((element) => {
      if (!element) return;

      if (element) {
        twitchUserImage.setAttribute("src", twitchProfileImageUrl);
        twitchUserImage.setAttribute("alt", twitchUserName);

        const fullWelcomeText = `${welcomeText} ${twitchUserName} ${welcomeChat}`;
        twitchUserWelcome.textContent = fullWelcomeText;

        console.log(
          `💬 Welcome-Text: "${fullWelcomeText}" (${fullWelcomeText.length} Zeichen)`,
        );
      }
    });

    adjustFontSize();
  }

  function propertyToken() {
    hiddenElToken();
    twitchPropertyToken();
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function welcomeAnimationToken() {
    console.log("🎬 Animation startet...");

    const elementArray = [backgroundImageDiv, twitchUserWelcome].filter(
      Boolean,
    );

    const styleSlideBottomTopIn = "slide-bottom-top-in";
    const styleSlideTopBottomOut = "slide-top-bottom-out";
    const styleSlideLeftRightIn = "slide-left-right-in";
    const styleSlideRightLeftOut = "slide-right-left-out";
    const styleUnderlineSlideIn = "underline-slide-in";
    const styleUnderlineSlideOut = "underline-slide-out";

    const transitionTime = 1500;
    const transitionProperty = `visibility ${transitionTime}ms cubic-bezier(0.445, 0.05, 0.55, 0.95), opacity ${transitionTime}ms cubic-bezier(0.445, 0.05, 0.55, 0.95)`;

    const loading = 500;
    const onOff = 1250;
    const duration = 5000;
    const clearTime = 500;

    propertyToken();
    await wait(loading);

    console.log("⬆️ Slide background in...");
    backgroundImageDiv.style.visibility = visible;
    backgroundImageDiv.style.opacity = one;
    backgroundImageDiv.style.transition = transitionProperty;
    backgroundImageDiv.classList.remove(styleSlideTopBottomOut);
    backgroundImageDiv.classList.add(styleSlideBottomTopIn);
    await wait(onOff);

    console.log("➡️ Slide text in...");
    twitchUserWelcome.style.visibility = visible;
    twitchUserWelcome.style.opacity = one;
    twitchUserWelcome.style.transition = transitionProperty;
    twitchUserWelcome.classList.remove(styleSlideRightLeftOut);
    twitchUserWelcome.classList.add(styleSlideLeftRightIn);
    await wait(onOff);

    console.log("━━ Underline in...");
    twitchUserWelcome.classList.remove(styleUnderlineSlideOut);
    twitchUserWelcome.classList.add(styleUnderlineSlideIn);
    await wait(onOff);

    console.log(`⏳ Display for ${duration}ms...`);
    await wait(duration);

    console.log("━━ Underline out...");
    twitchUserWelcome.classList.remove(styleUnderlineSlideIn);
    twitchUserWelcome.classList.add(styleUnderlineSlideOut);
    await wait(onOff);

    console.log("⬅️ Slide text out...");
    twitchUserWelcome.classList.remove(styleSlideLeftRightIn);
    twitchUserWelcome.classList.add(styleSlideRightLeftOut);
    twitchUserWelcome.style.visibility = hidden;
    twitchUserWelcome.style.opacity = zero;
    twitchUserWelcome.style.transition = transitionProperty;
    await wait(onOff);

    console.log("⬇️ Slide background out...");
    backgroundImageDiv.classList.remove(styleSlideBottomTopIn);
    backgroundImageDiv.classList.add(styleSlideTopBottomOut);
    backgroundImageDiv.style.visibility = hidden;
    backgroundImageDiv.style.opacity = zero;
    backgroundImageDiv.style.transition = transitionProperty;
    await wait(onOff);

    elementArray.forEach((element) => {
      if (!element) return;

      element.style.visibility = hidden;
      element.style.opacity = zero;
    });

    setTimeout(() => {
      console.log("🧹 Cleanup...");
      twitchUserProfileImageId = null;
      twitchUserProfileImageExt = null;
      twitchUserName = null;

      twitchUserImage.setAttribute("src", "");
      twitchUserImage.setAttribute("alt", "");
      twitchUserWelcome.innerText = "";

      isAnimation = false;
      console.log("✅ Animation komplett!");
    }, clearTime);
  }

  (function elementToken() {
    const elementArray = [
      twitchWcWidgetMainDiv,
      twitchWcWidgetSubDiv,
      twitchUserImageDiv,
      backgroundImageDiv,
      twitchUserImage,
      twitchUserWcDiv,
      twitchUserWelcome,
    ];
    const eventArray = [copy, dragstart, keydown, select];

    elementArray.forEach((element) => {
      if (!element) return;

      eventArray.forEach((event) => {
        if (!event) return;

        element.addEventListener(event, (e) => e.preventDefault());
      });
    });

    elementArray.filter(Boolean).forEach((element) => {
      if (!element) return;

      if (robotoBold) {
        Object.assign(element.style, {
          fontFamily: robotoBold,
          webkitUserSelect: none,
          userSelect: none,
          cursor: def,
          pointerEvents: none,
        });
      }
    });
  })();

  console.log("🎬 Twitch Welcome Widget bereit!");
});
