let formData = {
    step2: {},
    step3: {},
};

let nextBtn = document.querySelector(".next");
let steps = document.querySelectorAll(".step");
let submit = document.querySelector(".Submit-btn");
let step2next = document.querySelector(".form-next");
let currentStep = 0;
let previewSubmit = document.querySelector(".Submit-preview-btn");

let secpYes = document.getElementById("secpYes");
let secpNo = document.getElementById("secpNo");
nextBtn.disabled = true;

secpYes.addEventListener("click", () => (nextBtn.disabled = false));
secpNo.addEventListener("click", () => (nextBtn.disabled = false));

function goToNextStep() {
    steps[currentStep].classList.remove("active");
    currentStep++;
    if (currentStep < steps.length) {
        steps[currentStep].classList.add("active");
    }
}

function backStep() {
    steps[currentStep].classList.remove("active");
    currentStep--;
    if (currentStep < 0) currentStep = 0;
    steps[currentStep].classList.add("active");
}

nextBtn.addEventListener("click", () => {
    if (secpNo.checked) {
        alert("You cannot proceed without Secp Registration");
        return;
    }
    goToNextStep();
});

step2next.addEventListener("click", () => {
    formData.step2 = {
        businessName: document.getElementById("businessNameInput").value.trim(),
        businessType: document.getElementById("businessTypeInput").value.trim(),
        cityInc: document.getElementById("cityIncorporation").value.trim(),
        aging: document.getElementById("agingBusiness").value.trim(),
        dateInc: document.getElementById("DateofInc").value.trim(),
        numEmployees: document.getElementById("numEmployees").value.trim(),
        businessLocation: document.getElementById("businessLocation").value.trim(),
        businessNature: document.getElementById("natureBusiness").value.trim(),
        expectedTurnover: document.getElementById("Expected").value.trim(),
        monthlyTurnover: document.getElementById("monthlyTurnover").value.trim(),
        transactionType: document.getElementById("transactionType").value.trim(),
        businessAddress: document.getElementById("businessName").value.trim(),
        secpRegistered: document.getElementById("secpYes").checked ? "yes" : "no",
        tradeRegistered: document.getElementById("tradeYes").checked ? "yes" : "no",
    };

    if (
        formData.step2.secpRegistered === "no" ||
        formData.step2.secpRegistered === ""
    ) {
        alert("You cannot continue without SECP registration!");
        return;
    }

    if (
        formData.step2.tradeRegistered === "no" ||
        formData.step2.tradeRegistered === ""
    ) {
        alert("Please select Yes Trade registration to continue!");
        return;
    }

    for (let key in formData.step2) {
        if (formData.step2[key] === "" || formData.step2[key] === null) {
            alert("⚠️ Please fill all Step2 fields before continuing!");
            return;
        }
    }

    console.log("Step2 Data:", formData.step2);
    goToNextStep();
});

submit.addEventListener("click", () => {
    formData.step3 = {
        cnicNum: document.getElementById("cnicNum").value.trim(),
        accHolderName: document.getElementById("accountHolderName").value.trim(),
        issuance: document.getElementById("issuance").value.trim(),
        fatherName: document.getElementById("fatherName").value.trim(),
        Nationality: document.getElementById("Nationality").value.trim(),
        resAddress: document.getElementById("resAddress").value.trim(),
        mailAddress: document.getElementById("mailAddress").value.trim(),
        contact: document.getElementById("contact").value.trim(),
        EmergencyContact: document.getElementById("EmergencyContact").value.trim(),
        secpRegistered: document.getElementById("secpYes_step3").checked ?
            "yes" :
            "no",
    };

    if (
        formData.step3.secpRegistered === "no" ||
        formData.step3.secpRegistered === ""
    ) 
    for (let key in formData.step3) {
        if (formData.step3[key] === "" || formData.step3[key] === null) {
            alert("⚠️ Please fill all Step3 fields before submitting!");
            return;
        }
    }

    console.log("Full Form Data:", formData);

    preview();

    goToNextStep();
});

function preview() {
    document.getElementById("previewBusinessName").value =
        formData.step2.businessName;
    document.getElementById("previewBusinessTypeInput").value =
        formData.step2.businessType;
    document.getElementById("previewCityIncorporation").value =
        formData.step2.cityInc;
    document.getElementById("previewagingofBusiness").value =
        formData.step2.aging;
    document.getElementById("previewDateinc").value =
        formData.step2.previewDateinc;
    document.getElementById("previewDateinc").value =
        formData.step2.previewDateinc;
    document.getElementById("noOfEmp").value = formData.step2.numEmployees;
    document.getElementById("previewNatofbus").value =
        formData.step2.businessNature;
    document.getElementById("previewBusinessOperating").value =
        formData.step2.businessLocation;
    document.getElementById("previewExpectedTurnover").value =
        formData.step2.expectedTurnover;
    document.getElementById("previewExpectedMonthly").value =
        formData.step2.monthlyTurnover;
    document.getElementById("previewTransactionType").value =
        formData.step2.transactionType;
    document.getElementById("previewbusinessName").value =
        formData.step2.businessAddress;

    document.getElementById("previewAccountHolder").value =
        formData.step3.accHolderName;
    document.getElementById("previewCnicNum").value =
        formData.step3.cnicNum;
    document.getElementById("previewAccountHolder").value =
        formData.step3.accHolderName;
    document.getElementById("previewCnicExpiry").value =
        formData.step3.issuance;
    document.getElementById("previewFatherName").value =
        formData.step3.fatherName;
    document.getElementById("previewCnicExpiry").value =
        formData.step3.issuance;
    document.getElementById("previewNationality").value =
        formData.step3.Nationality;
    document.getElementById("previewResidentialAddress").value =
        formData.step3.resAddress;
    document.getElementById("previewNationality").value =
        formData.step3.Nationality;
    document.getElementById("currentMailingAddress").value =
        formData.step3.mailAddress;
    document.getElementById("previewContact").value =
        formData.step3.contact;
    document.getElementById("previewEmergency").value =
        formData.step3.EmergencyContact;

}

previewSubmit.addEventListener("click", () => {
  console.log("✅ Final Preview Submitted!");
  alert("🎉 Your form has been successfully submitted!");
  goToNextStep(); // go to thank-you or confirmation section
});