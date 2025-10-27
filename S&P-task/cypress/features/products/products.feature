Feature: Search, verify and add product to the cart

  As a user I would like to search for a product, check its details
  So that I can add them to the cart

  Background: I am logged in on Sign up page
    Given I open the application
    And I click on MyAccount icon
    When I log in as a test user
    And Navigate to the signup page

  Scenario: Verify that the displayed products match the search criteria and filters applied
    When I select electronics category
    And I Apply filters to search 'Antenna'
    Then 'Antenna' is displayed as a product match the search criteria and filters applied

 Scenario: Navigation to the product details
    When I select electronics category
    And I Apply filters to search 'Antenna'
    And I select product 'Antenna'
    Then Product details are displayed

Scenario: Verify that the cart updates correctly with the selected item
    When I select electronics category
    And I Apply filters to search 'Antenna'
    When I select product
    And I add product to the cart
    Then Cart is updated correctly with the selected item 'Antenna' with quantity '1'