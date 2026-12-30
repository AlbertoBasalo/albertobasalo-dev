# Product scope: [Features](../../../AGENTS.md#features)
@F0001
Feature: Professional services
  As a company or professional developer
  I want to find training and consulting
  So that I can choose a service and contact Alberto

  @SC0001
  Scenario: Find services from the home page
    Given a visitor opens the home page
    When the visitor reads the services section
    Then the visitor sees links to consultation and training pages

  @SC0002
  Scenario: Find consulting topics
    Given a visitor opens /consultoria
    When the visitor reads the service descriptions
    Then the visitor sees architecture, testing, and legacy modernization

  @SC0003
  Scenario: Find training and contact options
    Given a visitor opens /formacion
    When the visitor reads the training options
    Then the visitor sees topics for AI-driven development, clean code, and testing
    And the visitor sees a link to the course catalog
    And the visitor sees a link to contact Alberto
