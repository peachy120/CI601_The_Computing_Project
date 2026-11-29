let login = false;
const bookingTableForm = document.querySelector("#booking_table_form");

const bookingTableNonMemberQuestion = bookingTableForm.querySelector("#booking_table_non_member_question");

window.addEventListener("load", async function() {

    const response  = await fetch("../Customer/php/booking_table.php", {
        credentials: "include"
    })

    const data = await response.json();

    if (data.error === "not_logged_in") {
        console.log("not logged in");
        login = false;
        bookingTableNonMemberQuestion.classList.add("display");
    } else if (data.login === "true") {
        console.log("member is logged in");
        login = true;
        bookingTableNonMemberQuestion.classList.remove("display");  
    }

})


const bookingName = bookingTableForm.querySelector("#booking_table_name");
const bookingTel = bookingTableForm.querySelector("#booking_table_tel");
const bookingEmail = bookingTableForm.querySelector("#booking_table_email");
const bookingDate = bookingTableForm.querySelector("#booking_table_date");
const bookingStartTime = bookingTableForm.querySelector("#booking_table_startTime");
const bookingMinorNo = bookingTableForm.querySelector("#booking_table_minor_no");
const bookingAdultNo = bookingTableForm.querySelector("#booking_table_adult_no");
const bookingElderlyNo = bookingTableForm.querySelector("#booking_table_elderly_no");
const bookingWheelchair = bookingTableForm.querySelector("#booking_table_wheelchair");
const bookingDescription = bookingTableForm.querySelector("#booking_table_description");

const hint_bookingName_empty = bookingTableForm.querySelector("#hint_booking_table_name_empty");
const hint_bookingTel_empty = bookingTableForm.querySelector("#hint_booking_table_tel_empty");
const hint_bookingTel_short = bookingTableForm.querySelector("#hint_booking_table_tel_short");
const hint_bookingEmail_empty = bookingTableForm.querySelector("#hint_booking_table_email_empty");
const hint_bookingEmail_invalid = bookingTableForm.querySelector("#hint_booking_table_email_invalid");
const hint_bookingEmail_short = bookingTableForm.querySelector("#hint_booking_table_email_short");
const hint_bookingDate_empty = bookingTableForm.querySelector("#hint_booking_table_date_empty");
const hint_bookingStartTime_empty = bookingTableForm.querySelector("#hint_booking_table_startTime_empty");
const hint_bookingStartTime_invalid = bookingTableForm.querySelector("#hint_booking_table_startTime_invalid");
const hint_bookingWith_empty = bookingTableForm.querySelector("#hint_booking_table_with_empty");
const hint_bookingMinorNo_empty = bookingTableForm.querySelector("#hint_booking_table_minor_no_empty");
const hint_bookingMinorNo_invalid = bookingTableForm.querySelector("#hint_booking_table_minor_no_invalid");
const hint_bookingAdultNo_empty = bookingTableForm.querySelector("#hint_booking_table_adult_no_empty");
const hint_bookingAdultNo_invalid = bookingTableForm.querySelector("#hint_booking_table_adult_no_invalid");
const hint_bookingElderlyNo_empty = bookingTableForm.querySelector("#hint_booking_table_elderly_no_empty");
const hint_bookingElderlyNo_invalid = bookingTableForm.querySelector("#hint_booking_table_elderly_no_invalid");
const hint_bookingNoAdultNoElderly = bookingTableForm.querySelector("#hint_booking_table_no_adult_elderly");
const hint_bookingWheelchair_empty = bookingTableForm.querySelector("#hint_booking_table_wheelchair_empty");
const hint_bookingType_empty = bookingTableForm.querySelector("#hint_booking_table_type_empty");
const hint_bookingAgreeRules_empty = bookingTableForm.querySelector("#hint_booking_table_agree_rules_empty");

const bookingTableFormButton = bookingTableForm.querySelector("#booking_table_form_button");

bookingTableFormButton.addEventListener("click", function(e) {

    e.preventDefault(e);   

    const bookingWith = bookingTableForm.querySelector("input[name='booking_table_with']:checked");
    const bookingType = bookingTableForm.querySelector("input[name='booking_table_type']:checked");
    const bookingAgreeRules = bookingTableForm.querySelector("input[name='booking_table_agree_rules']:checked");

    nameEntered = bookingName.value.trim();
    tel = bookingTel.value.trim();
    email = bookingEmail.value.trim();
    date = bookingDate.value;
    startTime = bookingStartTime.value;
    withSelected = bookingWith ? bookingWith : null;
    minorNo = bookingMinorNo.value;
    adultNo = bookingAdultNo.value;
    elderlyNo = bookingElderlyNo.value;
    wheelchair = bookingWheelchair.value.trim();
    typeSelected = bookingType ? bookingType : null;
    description = bookingDescription.value.trim();
    agreeRules = bookingAgreeRules ? bookingAgreeRules : null;

    let dataOK = true;
    
    if (login === false) {
        
        if (nameEntered.length === 0) {
            hint_bookingName_empty.classList.add("display");
            dataOK = false;
        } else {
            hint_bookingName_empty.classList.remove("display");
        }

        if (email.length === 0) {
            hint_bookingEmail_empty.classList.add("display");
            hint_bookingEmail_invalid.classList.remove("display");
            hint_bookingEmail_short.classList.remove("display");
            dataOK = false;
        } else if (email.length !== 0 && email.length < 11) {
            hint_bookingEmail_empty.classList.remove("display");
            hint_bookingEmail_invalid.classList.remove("display");
            hint_bookingEmail_short.classList.add("display");
            dataOK = false;
        } else if(email.indexOf("@") < 1) {
            hint_bookingEmail_empty.classList.remove("display");
            hint_bookingEmail_invalid.classList.add("display");
            hint_bookingEmail_short.classList.remove("display");
            dataOK = false;
        } else {
            hint_bookingEmail_empty.classList.remove("display");
            hint_bookingEmail_invalid.classList.remove("display");
            hint_bookingEmail_short.classList.remove("display");
        }

        if (tel.length === 0) {
            hint_bookingTel_empty.classList.add("display");
            hint_bookingTel_short.classList.remove("display");
            dataOK = false;
        } else if (tel.length < 8) {
            hint_bookingTel_empty.classList.remove("display");
            hint_bookingTel_short.classList.add("display");
            dataOK = false;
        } else {
            hint_bookingTel_empty.classList.remove("display");
            hint_bookingTel_short.classList.remove("display");
        }

    } 

    if (date === "") {
        hint_bookingDate_empty.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingDate_empty.classList.remove("display");
    }

    const timeSelected = timeToMinutes(startTime);

    const openingTime = 10 * 60;
    const lastOrderTime = 19 * 60;

    if (startTime === "") {
        hint_bookingStartTime_empty.classList.add("display");
        hint_bookingStartTime_invalid.classList.remove("display");
        dataOK = false;
    } else if (timeSelected < openingTime || timeSelected > lastOrderTime) {
        hint_bookingStartTime_empty.classList.remove("display");
        hint_bookingStartTime_invalid.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingStartTime_empty.classList.remove("display");
        hint_bookingStartTime_invalid.classList.remove("display");
    }

    if (withSelected === null) {
        hint_bookingWith_empty.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingWith_empty.classList.remove("display");
    }

    if (minorNo === "") {
        hint_bookingMinorNo_empty.classList.add("display");
        hint_bookingMinorNo_invalid.classList.remove("display");
        dataOK = false;
    } else if (minorNo < 0) {
        hint_bookingMinorNo_empty.classList.remove("display");
        hint_bookingMinorNo_invalid.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingMinorNo_empty.classList.remove("display");
        hint_bookingMinorNo_invalid.classList.remove("display");
    }

    if (adultNo === "") {
        hint_bookingAdultNo_empty.classList.add("display");
        hint_bookingAdultNo_invalid.classList.remove("display");
        dataOK = false;
    } else if (adultNo < 0) {
        hint_bookingAdultNo_empty.classList.remove("display");
        hint_bookingAdultNo_invalid.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingAdultNo_empty.classList.remove("display");
        hint_bookingAdultNo_invalid.classList.remove("display");
    }

    if (elderlyNo === "") {
        hint_bookingElderlyNo_empty.classList.add("display");
        hint_bookingElderlyNo_invalid.classList.remove("display");
        dataOK = false;
    } else if (elderlyNo < 0) {
        hint_bookingElderlyNo_empty.classList.remove("display");
        hint_bookingElderlyNo_invalid.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingElderlyNo_empty.classList.remove("display");
        hint_bookingElderlyNo_invalid.classList.remove("display");
    }

    if (elderlyNo === 0 && adultNo === 0 && minorNo !== 0) {
        hint_bookingNoAdultNoElderly.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingNoAdultNoElderly.classList.remove("display");
    }

    const guestNo = minorNo + adultNo + elderlyNo;

    if (wheelchair === "") {
        hint_bookingWheelchair_empty.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingWheelchair_empty.classList.remove("display");
    }

    const floorTypeOption = bookingTableForm.querySelector("#booking_table_type_floor");
    const highTopTypeOption = bookingTableForm.querySelector("#booking_table_type_highTop");

    if (wheelchair === "YES" || elderlyNo > 0) {
        floorTypeOption.classList.remove("display");
        highTopTypeOption.classList.remove("display");
    } else if (wheelchair === "NO") {
        floorTypeOption.classList.add("display");
        highTopTypeOption.classList.add("display");
    } else if (minorNo > 0 || guestNo > 6) {
        floorTypeOption.classList.add("display");
        highTopTypeOption.classList.remove("display");
    } else {
        floorTypeOption.classList.add("display");
        highTopTypeOption.classList.add("display");
    }

    if (typeSelected === null) {
        hint_bookingType_empty.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingType_empty.classList.remove("display");
    }

    if (agreeRules === null) {
        hint_bookingAgreeRules_empty.classList.add("display");
        dataOK = false;
    } else {
        hint_bookingAgreeRules_empty.classList.remove("display");
    }

    if (dataOK) {
        bookingTableForm.submit();

        //window.location.href = "../Customer/booking_table.html";

        //if (login === false) {
        //    console.log("Name: " + nameEntered);
        //    console.log("Tel: " + tel);
        //    console.log("Email: " + email);
        //}

        //console.log("Date: " + date);
        //console.log("Start Time:" + startTime);
        //console.log("With: " + withSelected);
        //console.log("Number of Minor Guest: " + minorNo);
        //console.log("Number of Adult Guest: " + adultNo);
        //console.log("Number of Elderly Guest: " + elderlyNo);
        //console.log("Wheelchair: " + wheelchair);
        //console.log("Table Type: " + typeSelected);
        //console.log("Description: " + description);
        //console.log("Agree Rule? " + agreeRules);
    }

})

function timeToMinutes(time) {
    const [hour, minute] = time.split(":").map(Number);
    return hour * 60 + minute;
}