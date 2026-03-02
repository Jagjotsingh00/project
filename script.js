const options = document.getElementById("options");

// const ramDiv = document.createElement("div");

// ramDiv.className = "ramDiv";

// options.appendChild(ramDiv);

// const ramHeading = document.createElement("h2");
// ramHeading.innerText = "RAM";
// ramHeading.id = "Ram";
// ramDiv.appendChild(ramHeading);

// const ramBtn1 = document.createElement("button");
// ramBtn1.innerText = "8GB (+₹0)";

// const ramBtn2 = document.createElement("button");
// ramBtn2.innerText = "16GB (+₹8000)";

// const ramBtn3 = document.createElement("button");
// ramBtn3.innerText = "32GB (+₹16000)";

// ramDiv.appendChild(ramBtn1);

// ramDiv.appendChild(document.createElement("br"));
// ramDiv.appendChild(ramBtn2);

// ramDiv.appendChild(document.createElement("br"));
// ramDiv.appendChild(ramBtn3);

// const storageDiv = document.createElement("div");

// storageDiv.className = "storageDiv";
// options.appendChild(storageDiv);

// const storageHeading = document.createElement("h2");
// storageHeading.innerText = "STORAGE";
// storageDiv.appendChild(storageHeading);

// const storageBtn1 = document.createElement("button");
// storageBtn1.innerText = "256GB (+₹0)";
// const storageBtn2 = document.createElement("button");
// storageBtn2.innerText = "512GB (+₹5000)";

// storageDiv.appendChild(storageBtn1);
// storageDiv.appendChild(document.createElement("br"));

// storageDiv.appendChild(storageBtn2);
// storageDiv.appendChild(document.createElement("br"));

// const colorDiv = document.createElement("div");
// colorDiv.className = "colorDiv";
// options.appendChild(colorDiv);

// const colorHeading = document.createElement("h2");
// colorHeading.innerText = "COLOR";
// colorDiv.appendChild(colorHeading);

// const colorBtn1 = document.createElement("button")
// colorBtn1.innerText = "SILVER"

// const colorBtn2 = document.createElement("button")
// colorBtn2.innerText = "BLACK"

// colorDiv.appendChild(colorBtn1)
// colorDiv.appendChild(document.createElement("br"))
// colorDiv.appendChild(colorBtn2)
// colorDiv.appendChild(document.createElement("br"))

const section = (title, divClassName, btn) => {
  let sectiondiv = document.createElement("div");
  sectiondiv.className = divClassName;

  const heading = document.createElement("h2");
  heading.innerText = title;
  sectiondiv.appendChild(heading);

  btn.forEach((i) => {
    const button = document.createElement("button");
    button.innerText = i;
    button.classList.add("option-btn", divClassName);
    // button.className = divClassName
    sectiondiv.appendChild(button);
    button.style.display = "block";

    // const ramButtons = document.querySelectorAll(".option-btn".divClassName);
    const buttons = document.querySelectorAll(`.option-btn, .${divClassName}`);
    buttons.forEach((btn1) => {
      btn1.addEventListener("click", () => {
        buttons.forEach((btn2) => {
          btn2.classList.remove("active");
        });
        btn1.classList.add("active");
      });
    });
  });
  options.appendChild(sectiondiv);
};

section("RAM", "ram", ["8GB (+₹0)", "16GB (+₹8000)", "32GB (+₹16000)"]);
section("STORAGE", "storage", ["256GB (+₹0)", "512GB (+₹5000)"]);
section("COLOR", "color", ["silver (+₹0)", "Black (+₹2000)"]);
console.log(section);
