import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { NewsletterSignupLink } from "../NewsletterSignupLink";

const meta = {
  title: "Components/NewsletterSignupLink",
  component: NewsletterSignupLink,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NewsletterSignupLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Sign up" });
    await expect(link).toHaveAttribute(
      "href",
      "https://forms.gle/gBZ8DWoRraGqLSCJA",
    );
    await expect(link).toHaveAttribute("target", "_blank");
  },
};
