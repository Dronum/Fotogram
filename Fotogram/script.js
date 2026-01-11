const OverlayRef = document.getElementById("overlay");

// #region Globale Variablen

const imgFiles = [
  "./img/mountain.jpg",
  "./img/anime.jpg",
  "./img/heaven.png",
  "./img/bird.jpg",
  "./img/storm.jpg",
  "./img/river.jpg",
  "./img/duck.jpg",
  "./img/guy.jpg",
  "./img/bird2.jpg",
  "./img/leopard.jpg",
  "./img/frozenriver.jpg",
  "./img/tree.jpg",
];

let currentIndex = 0;

// #endregion Globale Variablen

// #region Overlay

function showOverlay(index) {
  console.log("showOverlay() started:", { index });
  const OverlayRef = document.getElementById("overlay");
  const img = document.getElementById("currentPicture");
  currentIndex = index;

  console.log("currentIndex set:", currentIndex);
  counter();
  img.src = imgFiles[currentIndex];
  img.alt = document.querySelectorAll("#content img")[currentIndex].alt;
  console.log("picturesource set:", img.src);


  img.onload = () => {
    console.log("picture loaded:", img.src);
    countCurrentImage();
    showDescription();
    document.body.style.overflow = "hidden";
    OverlayRef.showModal();
  };
}

function closeOverlay() {
  const OverlayRef = document.getElementById("overlay");

  OverlayRef.close();
  document.body.style.overflow = "";
}

function counter() {
}

//#region Eventlistener (Close)

const overlay = document.getElementById("overlay");

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) {
    closeOverlay();
  }
});

//#endregion Eventlistener (Close)

function OpenCurrentPicture() {
  const openPicture = document.getElementById("currentPicture");

  console.log("Opencurrentpicture:", {
    index: currentIndex,
    src: imgFiles[currentIndex],
    alt: document.querySelectorAll("#content img")[currentIndex].alt,
  });

  openPicture.src = imgFiles[currentIndex];
  openPicture.alt = document.querySelectorAll("#content img")[currentIndex].alt;
}

function countCurrentImage() {
  const counter = document.getElementById("counter");

  console.log("countCurrentImage:", {
    index: currentIndex,
    text: `${currentIndex + 1} / ${imgFiles.length}`,
  });

  counter.textContent = `${currentIndex + 1} / ${imgFiles.length}`;
}

function switchSelectedPhotoLeft() {
  console.log("<- Left Navigation:", { vorher: currentIndex });
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = imgFiles.length - 1;
  }
  console.log("<- New Index:", currentIndex);
  OpenCurrentPicture();
  countCurrentImage();
  showDescription();
}

function switchSelectedPhotoRight() {
  console.log("-> Right Navigation:", { vorher: currentIndex });
  if (currentIndex < imgFiles.length - 1) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  console.log("-> New Index:", currentIndex);
  OpenCurrentPicture();
  countCurrentImage();
  showDescription();
}

const thumbnails = document.querySelectorAll("#content img");

function showDescription() {
  const openPicture = document.getElementById("currentPicture");
  const titleRef = document.getElementById("imgTitle");

  console.log("showDescription:", { alt: openPicture.alt });

  titleRef.textContent = openPicture.alt;
}

// #endregion Overlay
