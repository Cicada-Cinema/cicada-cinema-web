import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { ImageWithText } from "../ImageWithText";
import type { Photo } from "../PhotoGrid";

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

const missionBlurb = (
  <p>
    Cicada Cinema is a nonprofit movie theater in Bloomington, IN. Our mission
    is to provide high-quality screenings of underrepresented cinema - the old,
    the new, and the locally created. Volunteer run and community driven, Cicada
    Cinema aims to create an independent space for film and film lovers.
  </p>
);

/** Asserts the image, the heading, and which side the image sits on. */
async function expectImageWithText(
  canvasElement: HTMLElement,
  { heading, imageRight }: { heading: string; imageRight: boolean },
) {
  const canvas = within(canvasElement);
  const images = canvas.getAllByRole("img");
  await expect(images).toHaveLength(1);
  const [image] = images;
  await expect(image).toHaveAttribute("alt");
  await expect(image).toHaveAttribute("loading", "lazy");
  if (imageRight) {
    await expect(image).toHaveClass("md:order-last");
  } else {
    await expect(image).not.toHaveClass("md:order-last");
  }
  await expect(canvas.getByRole("heading", { name: heading })).toBeVisible();
}

const meta = {
  title: "Components/ImageWithText",
  component: ImageWithText,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <section className="page-container py-16">
        <Story />
      </section>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    photo: { control: "object" },
    imagePosition: { control: "inline-radio", options: ["left", "right"] },
    children: { control: false },
  },
  args: {
    photo: warehouse,
    heading: "Our Mission",
    children: missionBlurb,
  },
} satisfies Meta<typeof ImageWithText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ImageLeft: Story = {
  play: ({ canvasElement }) =>
    expectImageWithText(canvasElement, {
      heading: "Our Mission",
      imageRight: false,
    }),
};

export const ImageRight: Story = {
  args: { photo: barrelRoom, imagePosition: "right" },
  play: ({ canvasElement }) =>
    expectImageWithText(canvasElement, {
      heading: "Our Mission",
      imageRight: true,
    }),
};

export const LongText: Story = {
  args: {
    heading: "About Cicada Cinema",
    children: (
      <>
        <p>
          Cicada Cinema is a volunteer run 501(c)(3) non profit movie theater
          located in beautiful Bloomington, Indiana. Cicada Cinema was started
          by five Bloomington volunteers at the much-missed warehouse venue The
          Void on Halloween 2016.
        </p>
        <p>
          When The Void became…well…a void, Cicada rolled with the punches and
          began “popping up” across town, showing movies anywhere we could fit a
          screen and speakers. We&apos;ve screened films at the Orbit Room, the
          Back Door, Hopscotch Coffee, the FAR Center for Contemporary Arts, and
          more.
        </p>
        <p>
          Now, we are working on our next big project - a brick and mortar movie
          house at 615 N Fairview St Suite 1, Bloomington, IN 47404, right next
          door to our friends at <a href="#">Friendly Beasts</a>.
        </p>
      </>
    ),
  },
  play: ({ canvasElement }) =>
    expectImageWithText(canvasElement, {
      heading: "About Cicada Cinema",
      imageRight: false,
    }),
};

export const Mobile: Story = {
  args: { imagePosition: "right" },
  globals: { viewport: { value: "mobile1" } },
  play: ({ canvasElement }) =>
    expectImageWithText(canvasElement, {
      heading: "Our Mission",
      imageRight: true,
    }),
};
