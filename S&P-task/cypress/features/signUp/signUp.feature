Feature: User sign up

  As a user I would like to create account
  So that I can log in and use the system

  Background: I am on signup page
  Given I open the application
  And Navigate to the signup page

  Scenario: Create a new user account and logout with redirection to login page
    When I Create a new user account by entering an unique credentials
    And I click on MyAccount icon
    Then User details are shown
    When I select Log out option
    And I click on MyAccount icon
    Then Log in page is displayed

  Scenario Outline: Create a new user account - validations
    When I Create a new user account by entering incorrect "<value>" for "<field>"
    Then Error message "<message>" should be shown
        Examples:
      | value         | field   | message               |
      | incorrect@    | email   | Incorrect email       |
      | short         |password | incorrect password    |
      | i             |firstName| FirstName is too short|
      | s             |lastName | LastName is too short |


    