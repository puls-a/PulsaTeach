"""Offline compatibility checks: never log in or upload to Instagram."""

import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import instagram_client  # noqa: E402


class InstagramBotCompatibilityTests(unittest.TestCase):
    def setUp(self):
        patchers = [
            patch.object(instagram_client, "IG_USERNAME", "offline-user"),
            patch.object(instagram_client, "IG_PASSWORD", "offline-password"),
            patch.object(instagram_client, "SESSION_FILE", "offline-session.json"),
            patch.object(instagram_client, "Client"),
            patch.object(instagram_client, "logger"),
            patch.object(instagram_client.os.path, "exists", return_value=False),
        ]
        for patcher in patchers:
            patcher.start()
            self.addCleanup(patcher.stop)
        self.bot = instagram_client.InstagramBot()
        self.bot.client.login.assert_called_once_with("offline-user", "offline-password")
        self.bot.client.dump_settings.assert_called_once_with("offline-session.json")
        self.bot.random_delay = lambda *args: None

    def test_photo_reel_carousel_and_story_keep_their_upload_contract(self):
        self.assertTrue(self.bot.post_photo("photo.jpg", "Caption"))
        self.bot.client.photo_upload.assert_called_once_with("photo.jpg", "Caption")

        self.assertTrue(self.bot.post_reel("video.mp4", "Caption", "cover.jpg"))
        self.bot.client.clip_upload.assert_called_once_with("video.mp4", "Caption", thumbnail="cover.jpg")

        self.assertTrue(self.bot.post_carousel(["one.jpg", "two.jpg"], "Caption"))
        self.bot.client.album_upload.assert_called_once_with(["one.jpg", "two.jpg"], "Caption")

        self.assertTrue(self.bot.post_story("story.jpg"))
        self.bot.client.photo_upload_to_story.assert_called_once_with("story.jpg")

    def test_upload_error_returns_false_without_marking_the_post_successful(self):
        self.bot.client.clip_upload.side_effect = RuntimeError("offline upload failed")
        self.assertFalse(self.bot.post_reel("video.mp4", "Caption"))

    def test_installed_client_exposes_the_methods_used_by_the_bot(self):
        from instagrapi import Client
        for name in ("login", "load_settings", "dump_settings", "get_timeline_feed", "photo_upload", "clip_upload", "album_upload", "photo_upload_to_story"):
            with self.subTest(method=name):
                self.assertTrue(callable(getattr(Client, name, None)))


if __name__ == "__main__":
    unittest.main()
