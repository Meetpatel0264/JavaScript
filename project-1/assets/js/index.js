 $(document).ready(function () {
      const num1Element = document.getElementById("num1");
      const num2Element = document.getElementById("num2");
      const ansElement = document.getElementById("ans");
      const resetElement = document.getElementById("resetBtn");

      $("#sumBtn").on("click", function () {
        let num1 = Number(num1Element.value);
        let num2 = Number(num2Element.value);
        ansElement.value = `${num1 + num2}`;
      })

      $("#minusBtn").on("click", function () {
        let num1 = Number(num1Element.value);
        let num2 = Number(num2Element.value);
        ansElement.value = `${num1 - num2}`;
      })

      $("#multiplyBtn").on("click", function () {
        let num1 = Number(num1Element.value);
        let num2 = Number(num2Element.value);
        ansElement.value = `${num1 * num2}`;
      })

      $("#divisionBtn").on("click", function () {
        let num1 = Number(num1Element.value);
        let num2 = Number(num2Element.value);
        ansElement.value = `${num1 / num2}`;
      })

      $("#resetBtn").on("click", function () {
        num1Element.value = "";
        num2Element.value = "";
        ansElement.value = "";
      })
    });