// ==================== 1. برنامج البيانات الشخصية ====================
const printBtn1 = document.querySelector("#btn1");
const nameInp = document.querySelector("#n");
const ageInp = document.querySelector("#a");
const hobbyInp = document.querySelector("#h");
const msgDiv1 = document.querySelector("#msg1");

printBtn1.onclick = _=> {
    let name = nameInp.value;
    let age = ageInp.value;
    let hobby = hobbyInp.value;
    msgDiv1.style.display = "block";

    if(name && age && hobby) {
        if (!isNaN(age) && age > 0) {
            msgDiv1.innerHTML =
            "your name is: " + name +
            "<br>your age is: " + age +
            "<br>your hobby is: " + hobby;
        } else {
            msgDiv1.innerHTML = "Write your age correctly";
        }
    } else {
        msgDiv1.innerHTML = "please fill input!!";
    }
}

// ==================== 2. برنامج مساحة المستطيل ====================
const lengthInp = document.querySelector("#l");
const widthInp = document.querySelector("#w");
const printBtn2 = document.querySelector("#btn2");
const msgDiv2 = document.querySelector("#msg2");

printBtn2.onclick = _=> {
    let lengthi = +lengthInp.value;
    let width = +widthInp.value;
    msgDiv2.style.display = "block";
    if (isFinite(lengthi) && isFinite(width)) {
        if (lengthi > 0 && width > 0){
            msgDiv2.innerHTML = "Area of the rectangle: " + (lengthi * width);
        } else {
            msgDiv2.innerHTML = "The number is invalid, it must be greater than zero";
        }
    } else {
        msgDiv2.innerHTML = "please enter a number";
    }
}

// ==================== 3. برنامج الرقم الزوجي والفردي ====================
const numInp = document.querySelector("#num");
const printBtn3 = document.querySelector("#btn3");
const msgDiv3 = document.querySelector("#msg3");

printBtn3.onclick = _=> {
    msgDiv3.style.display = "block";
    let num = numInp.value.trim();

    if(num !== "" && !isNaN(num)){
        num % 2 == 0 ? msgDiv3.innerHTML = "This Number Is Even" : msgDiv3.innerHTML = "This Number Is Odd";
    } else {
        msgDiv3.innerHTML = "please enter a number";
    }
}

// ==================== 4. برنامج الفاتورة والضريبة ====================
const priceInput = document.querySelector("#price");
const quantityInput = document.querySelector("#quantity");
const calculateBtn = document.querySelector("#calculateBtn");
const resultDiv = document.querySelector("#result");

calculateBtn.onclick = () => {
    let price = parseFloat(priceInput.value);
    let quantity = parseInt(quantityInput.value);

    if (!isNaN(price) && !isNaN(quantity)) {
        let subtotal = price * quantity;
        let tax = subtotal * 0.15;
        let total = subtotal + tax;

        resultDiv.innerHTML = `
            الإجمالي قبل الضريبة: ${subtotal.toFixed(2)}<br>
            قيمة الضريبة (15%): ${tax.toFixed(2)}<br>
            <strong>الإجمالي النهائي بعد الضريبة: ${total.toFixed(2)}</strong>
        `;
    } else {
        resultDiv.innerHTML = "يرجى إدخال قيم صحيحة في حقول السعر والكمية.";
    }
};