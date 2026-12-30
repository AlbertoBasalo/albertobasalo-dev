# Product scope: [Features](../../../AGENTS.md#features)
@F0004
Feature: Site navigation
  As a visitor
  I want to navigate the public site and read it comfortably
  So that I can find information and legal terms

  @SC0008
  Scenario: Navigate from a public page
    Given a visitor opens a public page
    When the visitor uses the header or footer
    Then the visitor can reach the home page, training, courses, blog, and portfolio
    And the footer links to consulting and legal pages

  @SC0009
  Scenario: Select a theme
    Given a visitor opens the site
    When the visitor changes the theme
    Then the page switches between light and dark
    And the selected theme remains on the next visit

  @SC0010
  Scenario: Read legal content
    Given privacy, terms, and cookies entries exist in the legal collection
    When the visitor opens each corresponding legal URL
    Then the site renders the published legal text
