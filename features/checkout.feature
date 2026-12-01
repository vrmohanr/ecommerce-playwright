@checkout
Feature: Checkout
  As a logged-in customer
  I want to check out my cart
  So that I can place an order

  Background:
    Given the user is logged in as "standard_user"

  @smoke @TC10
  Scenario: Complete checkout end to end
    When the user adds "Sauce Labs Backpack" to the cart
    And the user opens the cart
    And the user proceeds to checkout
    And the user enters first name "John", last name "Doe" and postal code "10001"
    And the user finishes the order
    Then the confirmation message "Thank you for your order!" should be displayed