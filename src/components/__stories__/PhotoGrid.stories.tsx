import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PhotoGrid, type Photo } from "../PhotoGrid";

const outOfLife: Photo = {
  src: "/img/you-get-more-out-of-life.webp",
  alt: "A person facing a theater screen that reads: You get more out of life when you go out to a movie",
  width: 2560,
  height: 1440,
};

const warehouse: Photo = {
  src: "/img/screening-warehouse.webp",
  alt: "An audience seated in a warehouse venue, facing a screen showing the Cicada Cinema logo",
  width: 1920,
  height: 1280,
};

const barrelRoom: Photo = {
  src: "/img/screening-barrel-room.webp",
  alt: "Silhouettes watching the Cicada Cinema logo on a screen beside stacked barrels",
  width: 1280,
  height: 960,
};

const curtain: Photo = {
  src: "/Cicada_Curtain_CROP_2.webp",
  alt: "A red theater curtain",
  width: 2618,
  height: 1009,
};

/** Asserts image count, shared attributes, and which images fill the full row. */
async function expectGrid(
  canvasElement: HTMLElement,
  { count, fullWidthIndex }: { count: number; fullWidthIndex?: number },
) {
  const images = within(canvasElement).getAllByRole("img");
  await expect(images).toHaveLength(count);
  for (const [index, image] of images.entries()) {
    await expect(image).toHaveAttribute("alt");
    await expect(image).toHaveAttribute("loading", "lazy");
    if (index === fullWidthIndex) {
      await expect(image).toHaveClass("md:col-span-2", "object-contain");
    } else {
      await expect(image).not.toHaveClass("md:col-span-2");
      await expect(image).toHaveClass("object-cover");
    }
  }
}

const meta = {
  title: "Components/PhotoGrid",
  component: PhotoGrid,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    photos: { control: "object" },
  },
} satisfies Meta<typeof PhotoGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SinglePhoto: Story = {
  args: { photos: [outOfLife] },
  play: ({ canvasElement }) =>
    expectGrid(canvasElement, { count: 1, fullWidthIndex: 0 }),
};

export const TwoPhotos: Story = {
  args: { photos: [warehouse, barrelRoom] },
  play: ({ canvasElement }) => expectGrid(canvasElement, { count: 2 }),
};

export const ThreePhotos: Story = {
  args: { photos: [warehouse, barrelRoom, outOfLife] },
  play: ({ canvasElement }) =>
    expectGrid(canvasElement, { count: 3, fullWidthIndex: 2 }),
};

export const FourPhotos: Story = {
  args: { photos: [warehouse, barrelRoom, outOfLife, curtain] },
  play: ({ canvasElement }) => expectGrid(canvasElement, { count: 4 }),
};

export const Mobile: Story = {
  args: { photos: [warehouse, barrelRoom] },
  globals: { viewport: { value: "mobile1" } },
  play: ({ canvasElement }) => expectGrid(canvasElement, { count: 2 }),
};
