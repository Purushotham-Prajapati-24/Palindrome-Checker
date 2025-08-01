const form = document.getElementById("palindromeForm");
const text = document.getElementById("inputText");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const value = text.value;
    
    if (isPalindrome(value)) {
        resultDiv.textContent = `Yes, "${value}" is a palindrome!`;
        resultDiv.style.color = "black";

        resultDiv.innerHTML = resultDiv.innerHTML.replace(value, `<span style="color: #AA57CB; font-weight: bold;">${value}</span>`);

    } else {
        resultDiv.textContent = `No, "${value}" is not a palindrome.`;
        resultDiv.style.color = "black";
        
        resultDiv.innerHTML = resultDiv.innerHTML.replace(value,`<span style = "color:#AA57CB; font-weight:bold ;">${value}</span>`);
    }
});

function isPalindrome(str) {
    const cleaned = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    return cleaned === cleaned.split('').reverse().join('');
}