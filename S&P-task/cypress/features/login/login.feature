Feature: User login

  As a user I would like to log in to the application
  So that I can fully use the system

  Background: Application is opened
    Given I open the application

  Scenario: Log in using newly created account 
    And Navigate to the signup page
    And I Create a new user account by entering an unique credentials
    And I click on MyAccount icon
    And I select Log out option
    And I click on MyAccount icon
    And Log in page is displayed
    When I log in as a new user
    Then I am logged in

  Scenario: Login by test user
    And I click on MyAccount icon
    When I log in as a test user
    Then I am logged in

@loginApi
  Scenario: Login by test user
    And I click on MyAccount icon
    Then I am logged in