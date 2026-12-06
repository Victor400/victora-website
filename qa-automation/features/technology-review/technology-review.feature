
Feature: Technology Review form
  As a prospective Victora Technology customer
  I want to submit a Technology Review request
  So that my business requirements can be reviewed

  @smoke @e2e @crm
  Scenario: Successfully submit a Technology Review request
    Given I am on the Technology Review form
    When I complete the form with valid customer details
    And I submit the Technology Review request
    Then I should see the successful submission confirmation
    And the created lead should be saved in the backend
    And I should be able to retrieve the created lead through the API

  @validation
  Scenario Outline: Prevent submission when a required field is empty
    Given I am on the Technology Review form
    When I complete the form with valid customer details
    And I clear the "<field>" field
    And I attempt to submit the Technology Review request
    Then the "<field>" field should be rejected as required
    And the form should not be submitted

    Examples:
      | field           |
      | name            |
      | email           |
      | service         |
      | system_type     |
      | company_size    |
      | system_maturity |
      | timeline        |
      | budget          |
      | challenge       |

  @validation
  Scenario: Reject an invalid email address
    Given I am on the Technology Review form
    When I complete the form with an invalid email address
    And I attempt to submit the Technology Review request
    Then the browser should reject the email address
    And the form should not be submitted

  @validation
  Scenario Outline: Reject malformed email addresses
    Given I am on the Technology Review form
    When I complete the form with valid customer details
    And I replace the email address with "<email>"
    And I attempt to submit the Technology Review request
    Then the browser should reject the email address
    And the form should not be submitted

    Examples:
      | email                  |
      | missing-at.example.com |
      | user@                  |
      | @example.com           |

  @e2e @crm
  Scenario: Submit a Technology Review request without an optional company name
    Given I am on the Technology Review form
    When I complete the form with valid customer details but no company name
    And I submit the Technology Review request
    Then I should see the successful submission confirmation
    And the created lead should be saved without a company name

  @validation
  Scenario: Reject an invalid optional website URL
    Given I am on the Technology Review form
    When I complete the form with valid customer details
    And I replace the website address with "not-a-valid-url"
    And I attempt to submit the Technology Review request
    Then the browser should reject the website address
    And the form should not be submitted

  @e2e @crm
  Scenario: Submit a Technology Review request without an optional website
    Given I am on the Technology Review form
    When I complete the form with valid customer details but no website
    And I submit the Technology Review request
    Then I should see the successful submission confirmation
    And the created lead should be saved without a website value

  @e2e @crm
  Scenario: Save the selected Technology Review dropdown values
    Given I am on the Technology Review form
    When I complete the form using alternative valid dropdown selections
    And I submit the Technology Review request
    Then I should see the successful submission confirmation
    And the created lead should contain the selected dropdown values

  @api @e2e @crm
  Scenario: Verify the integrity of the created lead through the backend API
    Given I am on the Technology Review form
    When I complete the form with valid customer details
    And I submit the Technology Review request
    Then the backend should return a valid lead identifier
    And the created lead should contain the expected customer information
    And the lead should contain valid status and lead score values
