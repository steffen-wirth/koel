<?php

namespace App\Console\Commands;

use App\Enums\PlayableType;
use App\Models\Song;
use App\Services\Scanners\FileScanner;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Throwable;

class BackfillAudioPropertiesCommand extends Command
{
    protected $signature = 'koel:backfill-audio-properties';

    protected $description = 'Fill in the sample rate and bit depth of locally stored songs that do not have them yet.';

    public function handle(FileScanner $scanner): int
    {
        $updated = 0;
        $skipped = 0;

        Song::query(type: PlayableType::SONG)
            ->storedLocally()
            ->whereNull('songs.sample_rate')
            ->select('songs.id', 'songs.path')
            ->chunkById(
                500,
                static function ($songs) use ($scanner, &$updated, &$skipped): void {
                    foreach ($songs as $song) {
                        try {
                            $info = File::exists($song->path) ? $scanner->scan($song->path) : null;
                        } catch (Throwable) {
                            $info = null;
                        }

                        if (!$info?->sampleRate) {
                            $skipped++;

                            continue;
                        }

                        // Bypass the model so that updated_at and the search index stay untouched.
                        Song::query()
                            ->whereKey($song->id)
                            ->toBase()
                            ->update([
                                'sample_rate' => $info->sampleRate,
                                'bits_per_sample' => $info->bitsPerSample,
                            ]);

                        $updated++;
                    }
                },
                'songs.id',
                'id',
            );

        $this->components->info(sprintf('Updated %d song(s), %d file(s) missing or unreadable.', $updated, $skipped));

        return self::SUCCESS;
    }
}
