Feature: Email address matching

  Scenario: Typed email is shown in the field
    Given the user is on the Actions page
    When the user types "test@example.com" into the email field
    Then the email field contains "test@example.com"

  Scenario: Cleared email field is empty
    Given the user is on the Actions page
    When the user types "test@example.com" into the email field
    And the user clears the email field
    Then the email field is empty