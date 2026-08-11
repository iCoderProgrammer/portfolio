import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Navbar } from "../layout/Navbar";
import { Hero } from "../sections/Hero";
import { ThemeProvider } from "../../providers/theme-provider";

describe("Header & Hero Section Revamp", () => {
  it("renders Navbar with brand logo, nav items, theme toggle and resume CTA button", () => {
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    );

    // Brand logo
    expect(screen.getAllByText("Prem").length).toBeGreaterThan(0);

    // Nav links
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Skills")).toBeInTheDocument();
    expect(screen.getByText("Experience")).toBeInTheDocument();
    expect(screen.getByText("Projects")).toBeInTheDocument();
    expect(screen.getByText("Expertise")).toBeInTheDocument();
    expect(screen.getByText("Contact")).toBeInTheDocument();

    // Resume button
    expect(screen.getByText("Resume")).toBeInTheDocument();
  });

  it("renders Hero section content: status badge, headline, paragraph, CTAs, and scroll cue", () => {
    render(
      <ThemeProvider>
        <Hero />
      </ThemeProvider>
    );

    // Status badge
    expect(screen.getByText("SDE II")).toBeInTheDocument();

    // Paragraph
    expect(
      screen.getByText(
        /I engineer scalable, high-performance web applications for enterprise products/i
      )
    ).toBeInTheDocument();

    // Location
    expect(screen.getByText(/Delhi, India/i)).toBeInTheDocument();

    // CTA buttons
    expect(screen.getByText("View Projects")).toBeInTheDocument();
    expect(screen.getByText("Experience")).toBeInTheDocument();
    expect(screen.getByText("Résumé")).toBeInTheDocument();

    // Scroll cue
    expect(screen.getByText("Scroll")).toBeInTheDocument();
  });
});
