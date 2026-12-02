import { ApiKeyModal } from "@/presentation/components/ApiKeyModal";
import { MealDetailPage } from "@/presentation/pages/MealDetailPage";
import { SavedPage } from "@/presentation/pages/SavedPage";
import { useMealStore } from "@/presentation/stores/meal.store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { LazyMotion, domAnimation } from "motion/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/application/hooks/use-meals", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/application/hooks/use-meals")>();
  return {
    ...actual,
    useMealDetailQuery: () => ({
      data: {
        id: "52795",
        name: "Chicken Handi",
        thumb: "https://example.com/chicken.jpg",
        category: "Chicken",
        area: "Indian",
        instructions: "Cook chicken with spices.",
        steps: ["Cook chicken with spices."],
        tags: [],
        youtubeUrl: null,
        youtubeId: null,
        sourceUrl: null,
        ingredients: [{ name: "Chicken", measure: "500g" }],
      },
      isLoading: false,
    }),
    useExploreMealsQuery: () => ({ data: [], isLoading: false }),
  };
});

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    useParams: () => ({ mealId: "52795" }),
    Link: ({
      children,
      to,
      className,
    }: {
      children: React.ReactNode;
      to: string;
      className?: string;
    }) => (
      <a href={to} className={className}>
        {children}
      </a>
    ),
  };
});

function wrap(ui: React.ReactNode) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <LazyMotion features={domAnimation} strict>
        {ui}
      </LazyMotion>
    </QueryClientProvider>,
  );
}

describe("themealdb-web UI components", () => {
  beforeEach(() => {
    useMealStore.setState({
      bookmarks: [
        {
          id: "52874",
          name: "Beef and Mustard Pie",
          thumb: "https://example.com/pie.jpg",
          category: "Beef",
          area: "British",
        },
        {
          id: "52959",
          name: "Baked Salmon with Fennel",
          thumb: "https://example.com/salmon.jpg",
          category: "Seafood",
          area: "British",
        },
      ],
      checkedIngredients: {},
      customApiKey: "",
    });
  });

  it("renders and filters saved recipes in SavedPage", () => {
    wrap(<SavedPage />);
    expect(screen.getByText("Beef and Mustard Pie")).toBeInTheDocument();
    expect(screen.getByText("Baked Salmon with Fennel")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Filter saved recipes/i), {
      target: { value: "Salmon" },
    });
    expect(screen.queryByText("Beef and Mustard Pie")).not.toBeInTheDocument();
    expect(screen.getByText("Baked Salmon with Fennel")).toBeInTheDocument();
  });

  it("allows resetting TheMealDB API Key back to default '1' in ApiKeyModal", () => {
    useMealStore.setState({ customApiKey: "9973533" });
    wrap(<ApiKeyModal open={true} onClose={vi.fn()} />);

    expect(screen.getByLabelText(/TheMealDB API Key \(Opsional\)/i)).toHaveValue("9973533");
    fireEvent.click(screen.getByRole("button", { name: /Reset ke Default/i }));
    expect(useMealStore.getState().customApiKey).toBe("");
    expect(screen.getByText(/Direset ke Public Key/i)).toBeInTheDocument();
  });

  it("renders MealDetailPage without infinite selector loop when no ingredients are checked", () => {
    wrap(<MealDetailPage />);
    expect(screen.getByText(/Ingredients Checklist/i)).toBeInTheDocument();
    expect(screen.getByText("Chicken Handi")).toBeInTheDocument();
  });
});
