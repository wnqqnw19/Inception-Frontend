const VideoContentCategory = [
  {
    title: "Arts (Copyrightable)",
    options: [
      { name: "Music", hashtag: "#Music" },
      { name: "Art", hashtag: "#Art" },
      {
        name: "Writing (Screenplay, book, short story, movie, play)",
        hashtag: "#Writing",
      },
      { name: "Visual Arts/Crafts", hashtag: "#VisualArts/Crafts" },
    ],
  },
  {
    title: "Trademark",
    options: [{ name: "Trademarkable", hashtag: "#Trademarkable" }],
  },
  {
    title: "Inventing",
    options: [{ name: "Inventing (Patentable)", hashtag: "#Inventing" }],
  },
  {
    title: "Other",
    options: [
      { name: "Culinary Arts", hashtag: "#CulinaryArts" },
      { name: "Sports", hashtag: "#Sports" },
      { name: "Unknown", hashtag: "#UncategorizedContent" },
      { name: "Fill-In", hashtag: "#FillIn" },
    ],
  },
  {
    title: "Is this a live creation or is it pre-created?",
    options: [
      {
        name: "Live",
        hashtag: "#LiveCreation",
        description: "(not yet copywritten)",
      },
      {
        name: "Pre-created",
        hashtag: "#PreCreated",
        description: "(already copywritten)",
      },
    ],
  },
];

export default VideoContentCategory;
