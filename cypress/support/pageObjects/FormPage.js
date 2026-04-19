class FormPage {
  visit() {
    cy.visit("https://demoqa.com/automation-practice-form");
  }

  fillFirstName(name) {
    cy.get("#firstName").type(name);
  }

  fillLastName(name) {
    cy.get("#lastName").type(name);
  }

  fillEmail(email) {
    cy.get("#userEmail").type(email);
  }

  selectGender() {
    cy.contains("label", "Male").click();
  }

  fillMobile(number) {
    cy.get("#userNumber").type(number);
  }

  setDateOfBirth() {
    cy.get("#dateOfBirthInput").click();
  
    // 1. Select MONTH first
    cy.get(".react-datepicker__month-select").select("February");
  
    // 2. Select YEAR second (after month is set)
    cy.get(".react-datepicker__year-select").select("1930");
  
    // 3. Click day — but scope to CURRENT month only to avoid 
    //    clicking overflow days from adjacent months
    cy.get(".react-datepicker__day--028")
      .not(".react-datepicker__day--outside-month")
      .click();
  }

  setSubjects() {
    cy.get("#subjectsInput").type("Economics{enter}");
  }

  setHobbies() {
    cy.contains("label", "Music").click();
  }

  uploadFile() {
    cy.get("#uploadPicture").selectFile("files/test-image.jpg");
  }

  fillAddress(address) {
    cy.get("#currentAddress").type(address);
  }

  selectStateAndCity() {
    cy.get("#state").click();
    cy.contains("NCR").click();

    cy.get("#city").click();
    cy.contains("Delhi").click();
  }

  submit() {
    cy.get("#submit").click();
  }
}

export default FormPage;