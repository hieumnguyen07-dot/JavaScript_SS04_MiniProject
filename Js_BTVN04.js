function main() {
    let tiepTuc = true;

    while (tiepTuc) {
        let menu = "--- MENU BÀI TẬP JAVASCRIPT ---\n" +
            "1. Kiểm tra chẵn lẻ\n" +
            "2. Kiểm tra âm/dương/không\n" +
            "3. Tìm ước số\n" +
            "4. Tính giai thừa\n" +
            "5. Kiểm tra số nguyên tố\n" +
            "6. In n số nguyên tố đầu tiên\n" +
            "7. Tính tổng các chữ số\n" +
            "8. In dãy Fibonacci\n" +
            "9. Kiểm tra số hoàn hảo\n" +
            "0. Thoát\n" +
            "Vui lòng chọn số (0-9):";

        let choice = parseInt(prompt(menu));

        switch (choice) {
            case 1:
                let n1 = parseInt(prompt("Nhập số cần kiểm tra:"));
                alert(n1 % 2 === 0 ? n1 + " là số chẵn" : n1 + " là số lẻ");
                break;

            case 2:
                let n2 = parseFloat(prompt("Nhập số cần kiểm tra:"));
                if (n2 > 0) alert(n2 + " là số dương");
                else if (n2 < 0) alert(n2 + " là số âm");
                else alert("Số bạn nhập là số 0");
                break;

            case 3:
                let n3 = Math.abs(parseInt(prompt("Nhập số:")));
                let uocSo = [];
                for (let i = 1; i <= n3; i++) {
                    if (n3 % i === 0) uocSo.push(i);
                }
                alert("Các ước của " + n3 + " là: " + uocSo.join(", "));
                break;

            case 4:
                let n4 = parseInt(prompt("Nhập số n (n!):"));
                let giaiThua = 1;
                for (let i = 1; i <= n4; i++) giaiThua *= i;
                alert(n4 + "! = " + giaiThua);
                break;

            case 5:
                let n5 = parseInt(prompt("Nhập số:"));
                alert(isPrime(n5) ? n5 + " là số nguyên tố" : n5 + " không phải số nguyên tố");
                break;

            case 6:
                let n6 = parseInt(prompt("Nhập n:"));
                let count = 0, num = 2, result6 = [];
                while (count < n6) {
                    if (isPrime(num)) {
                        result6.push(num);
                        count++;
                    }
                    num++;
                }
                alert(n6 + " số nguyên tố đầu tiên: " + result6.join(", "));
                break;

            case 7:
                let n7 = prompt("Nhập số:");
                let tong = 0;
                for (let char of n7) {
                    if (!isNaN(parseInt(char))) tong += parseInt(char);
                }
                alert("Tổng các chữ số: " + tong);
                break;

            case 8:
                let n8 = parseInt(prompt("Nhập n số Fibonacci:"));
                let f1 = 0, f2 = 1, fibo = [];
                for (let i = 1; i <= n8; i++) {
                    fibo.push(f1);
                    let next = f1 + f2;
                    f1 = f2;
                    f2 = next;
                }
                alert("Dãy Fibonacci: " + fibo.join(", "));
                break;

            case 9:
                let n9 = parseInt(prompt("Nhập số:"));
                let tongUoc = 0;
                for (let i = 1; i < n9; i++) {
                    if (n9 % i === 0) tongUoc += i;
                }
                alert(tongUoc === n9 ? n9 + " là số hoàn hảo" : n9 + " không phải số hoàn hảo");
                break;

            case 0:
                tiepTuc = false;
                alert("Tạm biệt!");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
        }
    }
}
function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}