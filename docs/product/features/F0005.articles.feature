# Product scope: [Features](../../../AGENTS.md#features)
@F0005
Feature: Article publication
  As a professional developer
  I want to read articles about AI-driven development
  So that I can improve my methods and tools

  Rule: A published article has a page at /blog/{slug}/

    @SC0011
    Scenario: Browse articles
      Given the site has published articles with date and category metadata
      When the visitor opens /blog/
      Then the index lists articles newest first
      And each listed article links to its detail page
      And the visitor can open the herramientas and procedimientos category pages

    @SC0012
    Scenario: Read an article
      Given a published article has a unique slug
      When the visitor opens its detail page
      Then the page shows its title, subtitle, description, date, category, and Markdown content
      And internal links to other articles use /blog/{slug}/
      And internal links to courses use /cursos/

    @SC0013
    Scenario: Keep a draft article unpublished
      Given an article entry has draft set to true
      When the site builds
      Then the draft does not appear in the blog index or as a public article page
