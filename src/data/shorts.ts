/**
 * Short vertical videos from our YouTube channel.
 *
 * CLIENT: to add another short, copy a block below and change the `id`. The id
 * is the code at the end of the YouTube URL, for
 * https://youtube.com/shorts/DWCTQcxbY6Y the id is `DWCTQcxbY6Y`.
 *
 * The thumbnail and the player are both worked out from the id, so there is
 * nothing else to fill in. `title` is used as the link text for screen readers, * so please describe what is actually in the clip.
 */

export interface Short {
  /** YouTube video id, from the end of the share URL. */
  id: string;
  title: string;
}

export const shorts: Short[] = [
  {
    id: "DWCTQcxbY6Y",
    title: "A moment from one of our recent tours",
  },
  {
    id: "wtf8SAvBlIE",
    title: "Travelling with an ARS I-Tours group",
  },
  {
    id: "nB2l2bqIdGY",
    title: "On the road with our travellers",
  },
];

/** Poster frame for a given video. */
export const shortThumbnail = (id: string) =>
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** Watch page, used as the no-JavaScript fallback link. */
export const shortWatchUrl = (id: string) => `https://youtube.com/shorts/${id}`;
