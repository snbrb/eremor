import {describe, it, expect, vi, beforeAll, afterEach} from "vitest";
import { render, screen } from "@testing-library/react";
import UserRegistrationForm from "../../../../src/features/auth/components/UserRegistrationForm";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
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

function LoginProbe() {
    const { state } = useLocation();
    return <div>login page {state?.registered ? "registered" : ""} {state?.email}</div>;
}

function renderForm() {
    return render(
        <MemoryRouter initialEntries={["/register"]}>
            <Routes>
                <Route path="/register" element={<UserRegistrationForm />} />
                <Route path="/login" element={<LoginProbe />} />
            </Routes>
        </MemoryRouter>
    );
}

describe("UserRegistrationForm", () => {
    it("should render the registration form", () => {

        renderForm();

        expect(
            screen.getByText("User Registration Form")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: /signup/i })
        ).toBeInTheDocument();
    });

    it("get the button and click", async () => {
        renderForm();
        const button = screen.getByText("Signup")
        expect(
            button
        ).toBeInTheDocument();


        //fireEvent.click(button);
        const user = userEvent.setup();

        await user.click(button);
        expect(await screen.findByText("Full name is required")).toBeInTheDocument();

    });

    it("navigates to /login with registration state after a valid submit", async () => {
        renderForm();
        const user = userEvent.setup();

        await user.type(screen.getByLabelText(/full name/i), "Frodo Baggins");
        await user.type(screen.getByLabelText(/your email/i), "frodo@shire.me");
        await user.type(screen.getByLabelText(/password/i), "Ring1234");
        await user.click(document.getElementById("terms")!);
        await user.click(screen.getByRole("button", { name: /signup/i }));

        expect(await screen.findByText(/login page registered frodo@shire.me/)).toBeInTheDocument();
    });
});
