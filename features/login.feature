@login
Feature: Login
  As a SauceDemo customer
  I want to log in to the store
  So that I can browse and buy products

  Background:
    Given the user is on the login page

  @smoke @TC01
  Scenario: Successful login with valid credentials
    When the user logs in with username "standard_user" and password "secret_sauce"
    Then the products page should be displayed

  @TC02
  Scenario: Login fails with an invalid password
    When the user logs in with username "standard_user" and password "wrong_password"
    Then the error message "Epic sadface: Username and password do not match any user in this service" should be displayed

  @TC03
  Scenario: Locked out user cannot log in
    When the user logs in with username "locked_out_user" and password "secret_sauce"
    Then the error message "Epic sadface: Sorry, this user has been locked out." should be displayed

  @TC04
  Scenario: Login fails when username is empty
    When the user logs in with username "" and password "secret_sauce"
    Then the error message "Epic sadface: Username is required" should be displayed

  @TC05
  Scenario: Login fails when password is empty
    When the user logs in with username "standard_user" and password ""
    Then the error message "Epic sadface: Password is required" should be displayed