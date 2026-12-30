# Product scope: [Features](../../../AGENTS.md#features)
@F0002
Feature: Course catalog
  As a professional developer
  I want to explore courses and read their details
  So that I can select training for my work

  Rule: A published course has a page at /cursos/{slug}/

    @SC0004
    Scenario: Browse courses by group
      Given the site has published courses with group and order metadata
      When the visitor opens /cursos/
      Then the catalog shows entrance, specialization, and advanced groups
      And courses within a group follow their order
      And each listed course links to its detail page

    @SC0005
    Scenario: Read a course
      Given a published course has a unique slug
      When the visitor opens its detail page
      Then the page shows its title, description, and Markdown content
      And the page shows the category, level, duration, and tags when present
      And the page has a contact link for company training

    @SC0006
    Scenario: Keep a draft outside the catalog
      Given a draft course exists only in .product/cursos/
      When the site builds
      Then the draft does not appear in the catalog or as a new course page
