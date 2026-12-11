import {describe, it, expect, vi, beforeAll, afterEach} from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import UserRegistrationForm from "../../../src/features/components/UserRegistrationForm";
import userEvent from "@testing-library/user-event";
// Fix for @material-tailwind/react ripple crash in JSDOM
beforeAll(() => {
    Element.prototype.animate = vi.fn().mockImplementation(() => ({
        finished: Promise.resolve(),
        cancel: vi.fn(),
        play: vi.fn(),
        pause: vi.fn(),
    }));
});

afterEach(() => {
    vi.restoreAllMocks();
});

describe("UserRegistrationForm", () => {
    it("should render the registration form", () => {

        render(<UserRegistrationForm />);

        expect(
            screen.getByText("User Registration Form")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: /sign up/i })
        ).toBeInTheDocument();
    });

    it("get the button and click", async () => {
        const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        render(<UserRegistrationForm />);
        const button = screen.getByText("Submit")
        expect(
            button
        ).toBeInTheDocument();


        //fireEvent.click(button);
        const user = userEvent.setup();

        await user.click(button);
        expect(await screen.findByText("Full name is required")).toBeInTheDocument();

    });
});