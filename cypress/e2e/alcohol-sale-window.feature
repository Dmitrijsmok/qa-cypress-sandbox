@skip
Feature: Alcohol sale window validation

  Scenario Outline: Alcohol order is accepted or rejected by time
    Given the cart contains alcohol
    When the customer places the order on "<day>" at "<time>" Riga time
    Then the order is "<result>"

  Examples:
      | day       | time  | result   |
      | Wednesday | 09:59 | rejected |
      | Wednesday | 10:00 | accepted |
      | Wednesday | 19:59 | accepted |
      | Wednesday | 20:00 | rejected |
      | Sunday    | 17:59 | accepted |
      | Sunday    | 18:00 | rejected |