const totalBill = 6000;

if(totalBill > 5000) {
    const discount = 30;
    const afterDiscountBill = totalBill - totalBill/100*30; //total bill - discount amount

    console.log(afterDiscountBill);
}