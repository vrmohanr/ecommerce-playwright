@products
Feature: Products and cart
  As a logged-in customer
  I want to manage products in my cart
  So that I can choose what to buy

  Background:
    Given the user is logged in as "standard_user"

  @smoke @TC06
  Scenario: Add a product to the cart
    When the user adds "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"

  @TC07
  Scenario: Remove a product from the cart
    When the user adds "Sauce Labs Backpack" to the cart
    And the user removes "Sauce Labs Backpack" from the cart
    Then the cart badge should not be displayed

  @TC08
  Scenario: Sort products by price from low to high
    When the user sorts products by "Price (low to high)"
    Then the product prices should be in ascending order

  @TC09
  Scenario: Logout from the application
    When the user logs out
    Then the login page should be displayed