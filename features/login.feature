Feature: Login
  Scenario: Valid user can log in
    Given I am on the login page
    When I log in with "standard_user" and "secret_sauce"
    Then I should be on the inventory page
