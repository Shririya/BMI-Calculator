function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;
  const result = document.getElementById("result");
  const tips = document.getElementById("tips");

  // Reset previous result
  result.className = "";
  result.textContent = "";
  tips.textContent = "";

  // Input validation
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0 || height > 3) {
    result.textContent = "❌ Please enter valid numbers.";
    result.style.color = "red";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let category = "";
  let tip = "";

  if (bmi < 18.5) {
    category = "Under Weight";
    result.className = "under";
    tip = "🧃 Try adding more calories to your meals!";
  } else if (bmi < 25) {
    category = "Normal";
    result.className = "normal";
    tip = "✅ Keep up the healthy lifestyle!";
  } else if (bmi < 30) {
    category = "Over Weight";
    result.className = "over";
    tip = "🚶‍♂️ Try regular walking and portion control.";
  } else {
    category = "Obese";
    result.className = "obese";
    tip = "🏃‍♀️ Consider diet consultation and daily activity.";
  }

  result.textContent = `Your BMI is ${bmi} (${category})`;
  tips.textContent = tip;
}

function clearFields() {
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("result").textContent = "";
  document.getElementById("tips").textContent = "";
  document.getElementById("result").className = "";
}
 