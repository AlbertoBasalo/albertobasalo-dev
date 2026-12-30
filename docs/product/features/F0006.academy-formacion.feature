# Product scope: [Features](../../../AGENTS.md#features)
@F0006
Feature: Academy training content in Formación
  As a professional developer or training provider
  I want the remaining aicode.academy training messages on /formacion
  So that I can choose courses and custom training without a second brand site

  Rule: Unique academy messages live under /formacion without repeating the home AIDD or Programación Inteligente promo

    @SC0014
    Scenario: Read academy value propositions on Formación
      Given a visitor opens /formacion
      When the visitor reads the page
      Then the hero states that AI will change the job for good
      And near the top the visitor sees a prominent link to the course catalog
      And the visitor sees featured links to Programación Inteligente and Spec-Driven Development Inteligente
      And near the top the visitor sees custom course cards for content and format choices with a contact link
      And the visitor sees Spec Driven Development and Real World value cards
      And the obsolete topic list section is absent
