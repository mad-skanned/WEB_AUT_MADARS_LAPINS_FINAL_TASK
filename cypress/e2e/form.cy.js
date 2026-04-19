import FormPage from "../support/pageObjects/FormPage";

describe("Automation Practice Form Test", () => {
  const form = new FormPage();

  it("fills and submits the form correctly", () => {
    form.visit();

    form.fillFirstName("John");
    form.fillLastName("Doe");
    form.fillEmail("john.doe@example.com");
    form.selectGender();
    form.fillMobile("1234567890");

    form.setDateOfBirth();
    form.setSubjects();
    form.setHobbies();
    form.uploadFile();
    form.fillAddress("123 Main Street");

    form.selectStateAndCity();

    form.submit();

  // VALIDATIONS
  cy.get(".table-responsive").within(() => {
    cy.contains("td", "Student Name")
      .siblings("td")
      .should("have.text", "John Doe");

    cy.contains("td", "Student Email")
     .siblings("td")
     .should("have.text", "john.doe@example.com");

    cy.contains("td", "Gender")
      .siblings("td")
      .should("have.text", "Male");

    cy.contains("td", "Mobile")
      .siblings("td")
     .should("have.text", "1234567890");

    cy.contains("td", "Date of Birth")
      .siblings("td")
      .should("have.text", "28 February,1930");

    cy.contains("td", "Subjects")
      .siblings("td")
      .should("have.text", "Economics");

    cy.contains("td", "Hobbies")
      .siblings("td")
      .should("have.text", "Music");

    cy.contains("td", "Picture")
      .siblings("td")
      .should("have.text", "test-image.jpg");

    cy.contains("td", "Address")
      .siblings("td")
      .should("have.text", "123 Main Street");

    cy.contains("td", "State and City")
      .siblings("td")
      .should("have.text", "NCR Delhi");
  });
  });
});