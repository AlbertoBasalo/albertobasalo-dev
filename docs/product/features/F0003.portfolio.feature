# Product scope: [Features](../../../AGENTS.md#features)
@F0003
Feature: Portfolio
  As a prospective customer
  I want to see Alberto's experience
  So that I can decide whether to contact him

  @SC0007
  Scenario: Read the portfolio
    Given a visitor opens /portfolio
    When the visitor reads the portfolio
    Then the page lists companies and organizations
    And the page shows training partners and a contact link
