function CheckPalindrome(str) {
    const normalized = str.toLowerCase();
    const reversed = normalized.split("").reverse().join("");

    if (normalized === reversed) {
        console.log("Palindrome");
    } else {
        console.log("Not Palindrome");
    }
}

CheckPalindrome("madAm");