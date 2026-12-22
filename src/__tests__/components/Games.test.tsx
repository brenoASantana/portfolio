import { createInstance } from "i18next";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { I18nextProvider, initReactI18next } from "react-i18next";
import Games from "../../components/Games";
import ptBR from "../../i18n/locales/pt-BR.json";

const testI18n = createInstance();

describe("Games section", () => {
  beforeAll(async () => {
    await testI18n.use(initReactI18next).init({
      resources: { "pt-BR": { translation: ptBR } },
      lng: "pt-BR",
      fallbackLng: "pt-BR",
      interpolation: { escapeValue: false },
    });
  });

  it("renders the featured game and safe external actions", () => {
    render(
      <I18nextProvider i18n={testI18n}>
        <Games />
      </I18nextProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Bastidores" }),
    ).toBeInTheDocument();

    const playLink = screen.getByRole("link", {
      name: "Jogar — Bastidores",
    });
    expect(playLink).toHaveAttribute(
      "href",
      "https://bastidores-eight.vercel.app",
    );
    expect(playLink).toHaveAttribute("target", "_blank");
    expect(playLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("shows technical details on expansion and replaces missing covers", () => {
    render(
      <I18nextProvider i18n={testI18n}>
        <Games />
      </I18nextProvider>,
    );

    const bastidoresCard = screen.getByRole("article", { name: "Bastidores" });
    const cover = within(bastidoresCard).getByRole("img", {
      name: "Cena de terror liminar do jogo Bastidores",
    });
    fireEvent.error(cover);

    expect(cover).not.toBeInTheDocument();
    expect(
      within(bastidoresCard).getByRole("img", { name: "Bastidores" }),
    ).toBeInTheDocument();

    fireEvent.click(within(bastidoresCard).getByText("Ver detalhes técnicos"));
    expect(within(bastidoresCard).getByText("Arquitetura")).toBeInTheDocument();
    expect(
      within(bastidoresCard).getByText(
        "Trilha sonora original composta por Elias Ledger.",
      ),
    ).toBeInTheDocument();
  });
});
