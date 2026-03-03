// const options = document.getElementById("options");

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

const options = document.getElementById("options");

const section = (title, divClassName, btn) => {
  let sectiondiv = document.createElement("div");
  sectiondiv.className = divClassName;

  const heading = document.createElement("h2");
  heading.innerText = title;
  sectiondiv.appendChild(heading);

  btn.forEach((i) => {
    const button = document.createElement("button");
    button.innerText = `${i.name} (+₹${i.price})`;
    button.value = i.price;
    button.classList.add("option-btn", divClassName);
    sectiondiv.appendChild(button);
    button.style.display = "block";

    button.addEventListener("click", () => {
      const buttons = document.querySelectorAll(`.option-btn.${divClassName}`);
      buttons.forEach((btn) => {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      state[divClassName] = i;

      console.log(calculate());
      updateSummary();
    });
  });
  options.appendChild(sectiondiv);
};

section("RAM", "ram", [
  { name: "8GB", price: 0 },
  { name: "16GB", price: 8000 },
  { name: "32GB", price: 16000 },
]);
section("STORAGE", "storage", [
  { name: "256GB", price: 0 },
  { name: "512GB", price: 5000 },
]);
section("COLOR", "color", [
  { name: "silver", price: 0 },
  { name: "Black", price: 8000 },
]);
// console.log(section);

const calculate = () => {
  const baseModelValue = 50000;
  let total = baseModelValue;
  const activeButtons = document.querySelectorAll(".option-btn.active");

  activeButtons.forEach((btn) => {
    total = total + Number(btn.value);
  });
  document.getElementById("price").innerText = total;
  return total;
};

const state = {
  ram: null,
  storage: null,
  color: null,
};

const updateSummary = () => {
  summary.innerHTML = "";

  const ramLi = document.createElement("li");
  if (state.ram) {
    ramLi.innerText = "ram: " + state.ram.name;
  } else {
    ramLi.innerText = "ram: ";
  }
  summary.appendChild(ramLi);

  const storageLi = document.createElement("li");
  if (state.storage) {
    storageLi.innerText = "storage: " + state.storage.name;
  } else {
    storageLi.innerText = "storage: ";
  }
  summary.appendChild(storageLi);

  const colorLi = document.createElement("li");
  if (state.color) {
    colorLi.innerText = "color: " + state.color.name;
  } else {
    colorLi.innerText = "color: ";
  }
  summary.appendChild(colorLi);

  if (
    state.ram !== null &&
    state.storage !== null &&
    state.ram.name === "8GB" ||
    state.ram.name === "16GB" &&
    state.storage.name === "512GB"
  ) {
    alert("This combination is not available");
  }
  return;
};
