
document.addEventListener("DOMContentLoaded", function () {

  console.log("My Instagram website is running!");

  const instagramButton = document.querySelector(
    ".instagram-button"
  );

  if (instagramButton) {
    instagramButton.addEventListener("click", function () {
      console.log("Instagram profile button clicked!");
    });
  }

});
