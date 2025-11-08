"use strict";

const regex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
document.querySelector(".more-info").classList.add("hidden");
document
  .querySelector(".email-submit-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const email = document.querySelector("#pass").value;
    if (regex.test(email)) {
      document.querySelector(".more-info").classList.remove("hidden");
      document.querySelector(".password").classList.add("hidden");
    } else {
      alert("Enter a correct email");
    }
  });

//for hover box to appear but css is quicker
// document.querySelectorAll(".box").forEach((box) => {
//   box.addEventListener("mouseover", function () {
//     this.querySelector(".View-more").style.display = "block";
//   });

//   box.addEventListener("mouseout", function () {
//     this.querySelector(".View-more").style.display = "none";
//   });
// });

document.querySelectorAll(".View-more").forEach((btn) => {
  btn.addEventListener("click", function () {
    // find the .box-info inside the same box
    const boxInfo = this.closest(".box").querySelector(".box-info");
    if (boxInfo.style.display === "block") {
      boxInfo.style.display = "none";
      this.textContent = "View-more";
    } else {
      boxInfo.style.display = "block";
      this.textContent = "View-less";
    }
  });
});

// better code but only work if use the hidden in css not display:none e.g :  doc.query(".box").classlist.add("hidden")

/*document.querySelectorAll(".View-more").forEach((btn) => {
  btn.addEventListener("click", function () {
    const boxInfo = this.closest(".box").querySelector(".box-info");
    boxInfo.classList.toggle("hidden");
    this.textContent = boxInfo.classList.contains("hidden")
      ? "View more"
      : "View less";
  });
});*/
