Feature: add to cart

  Background:
    Given the login page is displayed

  Scenario Outline: add answer under question.
    Given Navigate to the "<url>"
    And Click the "Login" button to Navigate to landing page
    Given the user enters username "<username>"
    And the user enters password "<password>"
    When the user clicks the login button
    Then the user should be redirected to the inventory page.
    And add a backpack product to cart
    And checkout the product
    And fill the address
    then order the product

    Examples:
      | username                 | password      | url                        
      | standard_user            | secret-sauce  | https://www.saucedemo.com/      