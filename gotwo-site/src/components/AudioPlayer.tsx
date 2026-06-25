export default function AudioPlayer() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 max-w-md">
      <h3 className="font-semibold text-gray-900 mb-3">
        🎧 Ouça a apresentação do projeto
      </h3>

      <audio controls className="w-full">
       <source src="/audio/goTwoAudio.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}