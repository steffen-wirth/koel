<?php

namespace Tests\Feature\Commands;

use App\Models\Song;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

use function Tests\test_path;

class BackfillAudioPropertiesCommandTest extends TestCase
{
    #[Test]
    public function fillsInMissingPropertiesWithoutTouchingMetadata(): void
    {
        /** @var Song $song */
        $song = Song::factory()->createOne([
            'path' => test_path('songs/full-vorbis-comments.flac'),
            'title' => 'My own title',
        ]);
        $updatedAt = $song->updated_at;

        $this->artisan('koel:backfill-audio-properties')->assertSuccessful();

        $song->refresh();
        self::assertSame(44_100, $song->sample_rate);
        self::assertSame(24, $song->bits_per_sample);
        self::assertSame('My own title', $song->title);
        self::assertEquals($updatedAt, $song->updated_at);
    }
}
