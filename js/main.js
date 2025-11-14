let formData = {
    step1: {},
    step2: {},
};

let nextBtn = document.querySelector(".next");
let steps = document.querySelectorAll(".step");
let submit = document.querySelector(".Submit-btn");
let step2next = document.querySelector(".form-next");
let currentStep = 0;
let previewSubmit = document.querySelector(".Submit-preview-btn");

let secpYes = document.getElementById("secpYes");
let secpNo = document.getElementById("secpNo");
let secpYes2 = document.getElementById("secpYes2");
let secpNo2 = document.getElementById("secpNo2");
let USyes = document.getElementById("USyes");
let USno = document.getElementById("USno");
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
    formData.step1 = {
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
        expiry: document.getElementById("expiryDate").value.trim(),
        transactionType: document.getElementById("transactionType").value.trim(),
        businessAddress: document.getElementById("businessName").value.trim(),
        secpRegistered: secpYes2.checked ? "yes" : "no",
        tradeRegistered: document.getElementById("tradeYes").checked ? "yes" : "no",
    };


    for (let key in formData.step1) {
        if (formData.step1[key] === "" || formData.step1[key] === null) {
            alert(" Please fill all Step2 fields before continuing!");
            return;
        }
    }


    if (!secpYes2.checked && !secpNo2.checked) {
        alert(" Please select SECP registration (Yes or No)!");
        return;
    }

    if (secpNo2.checked) {
        alert(" You cannot continue without SECP registration!");
        return;
    }

    if (
        formData.step1.tradeRegistered === "no" ||
        formData.step1.tradeRegistered === ""
    ) {
        alert("Please select Yes Trade registration to continue!");
        return;
    }


    if (!/^\d{4}-\d{2}-\d{2}$/.test(formData.step1.dateInc)) {
        alert("Please enter a valid Incorporation date in YYYY-MM-DD format");
        return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(formData.step1.expiry)) {
        alert("Please enter a valid Expriy date in YYYY-MM-DD format");
        return;
    }

    console.log("Step1 Data:", formData.step1);
    goToNextStep();
});

submit.addEventListener("click", () => {
    formData.step2 = {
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
            "yes" : "no",
    };

    if (
        formData.step2.secpRegistered === "no" ||
        formData.step2.secpRegistered === ""

    )
        for (let key in formData.step2) {
            if (formData.step2[key] === "" || formData.step2[key] === null) {
                alert(" Please fill all Step2 fields before submitting!");
                return;
            }
        }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(formData.step2.issuance)) {
        alert("please enter a valid issuance date yyyy-mm-dd ");
        return;
    }

    console.log("Full Form Data:", formData);

    preview();

    goToNextStep();
});

function preview() {
    document.getElementById("previewBusinessName").value =
        formData.step1.businessName;
    document.getElementById("previewBusinessTypeInput").value =
        formData.step1.businessType;
    document.getElementById("previewCityIncorporation").value =
        formData.step1.cityInc;
    document.getElementById("previewagingofBusiness").value =
        formData.step1.aging;
    document.getElementById("previewDateinc").value =
        formData.step1.previewDateinc;
    document.getElementById("previewDateinc").value =
        formData.step1.dateInc;
    document.getElementById("noOfEmp").value =
        formData.step1.numEmployees;
    document.getElementById("previewNatofbus").value =
        formData.step1.businessNature;
    document.getElementById("previewBusinessOperating").value =
        formData.step1.businessLocation;
    document.getElementById("previewExpectedTurnover").value =
        formData.step1.expectedTurnover;
    document.getElementById("previewExpectedMonthly").value =
        formData.step1.monthlyTurnover;
    document.getElementById("previewTransactionType").value =
        formData.step1.transactionType;
    document.getElementById("previewbusinessName").value =
        formData.step1.businessAddress;

    document.getElementById("previewAccountHolder").value =
        formData.step2.accHolderName;
    document.getElementById("previewCnicNum").value =
        formData.step2.cnicNum;
    document.getElementById("previewAccountHolder").value =
        formData.step2.accHolderName;
    document.getElementById("previewCnicExpiry").value =
        formData.step2.issuance;
    document.getElementById("previewFatherName").value =
        formData.step2.fatherName;
    document.getElementById("previewExpiry").value =
        formData.step2.expiry;
    document.getElementById("previewNationality").value =
        formData.step2.Nationality;
    document.getElementById("previewResidentialAddress").value =
        formData.step2.resAddress;
    document.getElementById("previewNationality").value =
        formData.step2.Nationality;
    document.getElementById("currentMailingAddress").value =
        formData.step2.mailAddress;
    document.getElementById("previewContact").value =
        formData.step2.contact;
    document.getElementById("previewEmergency").value =
        formData.step2.EmergencyContact;

}

previewSubmit.addEventListener("click", () => {

    if (!USyes.checked && !USno.checked) {
        alert(" Please select US Director National (Yes or No)!");
        return;
    }

    console.log(" Final Preview Submitted!");
    alert(" Your form has been successfully submitted!");
    goToNextStep();
});