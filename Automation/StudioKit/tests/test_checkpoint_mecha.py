"""Regression checks for the SolidArc checkpoint study and its exported motion."""
import json
import struct
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import MeshKit
from Materials import StudioFinishes
from Parts.CheckpointMecha import BuildSpiderCheckpoint
from ValidateSolidArc import ValidateDocument


class CheckpointTests(unittest.TestCase):
    def test_rig_floor_and_document(self):
        kit = BuildSpiderCheckpoint()
        self.assertEqual(kit.CheckRig(), [])
        self.assertEqual(kit.LinkOf('Cannon').Parent, 'Turret')
        clip = kit.Clips[0]
        self.assertNotEqual(clip.Value('Turret', 3), 0)
        for second in range(13):
            low, _ = kit.Tessellate(clip, second).Bounds()
            self.assertGreaterEqual(low[2], -0.0005)
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'checkpoint.solidarc'
            kit.Author().Write(path)
            faults, facts = ValidateDocument(path)
            self.assertEqual(faults, [])
            self.assertGreater(facts['Bodies'], 100)

    def test_gltf_contains_animated_links(self):
        kit = BuildSpiderCheckpoint()
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'checkpoint.glb'
            MeshKit.WriteBinaryGltf(kit.Tessellate(), StudioFinishes, path, kit.Name,
                                    Rig=(kit.Links, kit.LinkMeshes()), Clips=kit.Clips)
            data = path.read_bytes()
            self.assertEqual(data[:4], b'glTF')
            length = struct.unpack_from('<I', data, 12)[0]
            document = json.loads(data[20:20 + length])
            animation = document['animations'][0]
            self.assertEqual(animation['name'], 'Checkpoint Scan')
            self.assertEqual(len(animation['channels']), 6)
            self.assertTrue(all(channel['target']['path'] == 'rotation' for channel in animation['channels']))
            nodes = {node.get('extras', {}).get('Link'): node for node in document['nodes']}
            self.assertIn('Cannon', nodes)
            self.assertIn('Turret', nodes)


if __name__ == '__main__':
    unittest.main()
