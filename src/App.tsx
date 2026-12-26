/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const STANDALONE_FILE = '/ciclope_3d.html';

export default function App() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-[#040910]">
      <iframe
        src={STANDALONE_FILE}
        title="Cíclope 3D"
        className="block h-full w-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </main>
  );
}
