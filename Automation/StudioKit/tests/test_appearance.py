"""Appearance-channel authoring and decoder-parity regression tests."""
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from Materials import StudioFinishes
from Parts.Mechas import MechaBuilders
from ValidateSolidArc import ValidateDocument


class AppearanceTests(unittest.TestCase):
    def ValidateTemporary(self, Document):
        with tempfile.TemporaryDirectory() as Directory:
            Path_ = Path(Directory) / 'Appearance.solidarc'
            Document.Write(Path_)
            return ValidateDocument(Path_)

    def test_mecha_finishes_have_valid_appearance_channels(self):
        for Name in ('MechaOlive', 'MechaOliveDark', 'MechaShieldGrey', 'MechaHazardYellow',
                     'MechaStencilWhite', 'MechaAmmoBelt', 'MechaDesertTan', 'MechaDesertWarm',
                     'MechaDesertRecess', 'MechaOpticGreen', 'MechaOpticRed'):
            with self.subTest(Name=Name):
                Finish = StudioFinishes[Name]
                self.assertEqual(len(Finish['BaseColour']), 3)
                self.assertTrue(all(0.0 <= Value <= 1.0 for Value in Finish['BaseColour']))
                self.assertTrue(0.0 <= Finish['Metallic'] <= 1.0)
                self.assertTrue(0.0 <= Finish['Roughness'] <= 1.0)
                if 'Emissive' in Finish:
                    self.assertGreater(max(Finish['Emissive']), 0.0)

    def test_mecha_documents_assign_a_valid_channel_to_each_painted_body(self):
        for Builder in MechaBuilders:
            Kit = Builder()
            Document = Kit.Author()
            Faults, Facts = self.ValidateTemporary(Document)
            self.assertEqual(Faults, [], Kit.Name)
            self.assertGreater(Facts['ColourChannels'], 0, Kit.Name)

            Assignments = Document.BodyColourChannels
            MaterialsByCaption = {Solid.Caption: Solid.Material for Solid in Kit.Solids}
            for Group in Kit.WeldGroups:
                self.assertEqual(len({MaterialsByCaption[Caption] for Caption in Group}), 1,
                                 (Kit.Name, Group))
            PaintedBodies = {Body for Body, _Matcap in Document.BodyMatcaps}
            AssignedBodies = {Body for Body, _Channel in Assignments}
            Channels = {Entry['Name']: Entry for Entry in Document.ColourChannels}
            self.assertEqual(AssignedBodies, PaintedBodies, Kit.Name)
            self.assertEqual(len(Assignments), len(AssignedBodies), Kit.Name)
            self.assertEqual({Channel for _Body, Channel in Assignments}, set(Channels), Kit.Name)
            CaptionByLabel = {Step.Label: Step.Caption for Step in Document.Steps}
            ChannelByCaption = {}
            for Body, Channel in Assignments:
                self.assertIn(Channel, StudioFinishes, (Kit.Name, Body, Channel))
                self.assertIn(Channel, Channels, (Kit.Name, Body, Channel))
                ChannelByCaption[CaptionByLabel[Body]] = Channel

            ExpectedPlates = {
                'AutocannonShieldWalker': {
                    'Torso': 'MechaOliveDark',
                    'Torso.Chest': 'MechaOlive',
                    'Torso.PelvisPlate': 'MechaOlive',
                    'Torso.Pod': 'MechaShieldGrey',
                    'Torso.PodSpindle': 'MechaOliveDark',
                    'Torso.PodLip': 'MechaHazardYellow',
                    'Torso.Cannon': 'MechaOliveDark',
                },
                'DesertAssaultWalker': {
                    'Torso': 'MechaDesertRecess',
                    'Torso.Pelvis': 'MechaDesertWarm',
                    'Torso.Abdomen': 'MechaDesertTan',
                    'Torso.Chest': 'MechaDesertTan',
                    'Torso.Chest.Face': 'MechaDesertWarm',
                    'Torso.Collar': 'MechaDesertWarm',
                    'Torso.Collar.Face': 'MechaDesertTan',
                    'Torso.Collar.Helmet.AntennaRoot': 'MechaDesertRecess',
                    'Torso.Collar.Helmet.AntennaMast': 'MechaShieldGrey',
                },
            }
            for Caption, Finish in ExpectedPlates[Kit.Name].items():
                self.assertEqual(ChannelByCaption.get(Caption), Finish, (Kit.Name, Caption))

            self.assertGreater(Channels['MechaOpticGreen']['Emissive'], 0.0, Kit.Name)
            if Kit.Name == 'DesertAssaultWalker':
                self.assertGreater(Channels['MechaOpticRed']['Emissive'], 0.0, Kit.Name)

    def test_validator_rejects_duplicate_and_out_of_range_channels(self):
        Kit = MechaBuilders[0]()
        Document = Kit.Author()
        Document.ColourChannels.append(dict(Document.ColourChannels[0]))
        Faults, _Facts = self.ValidateTemporary(Document)
        self.assertTrue(any('is declared twice' in Fault for Fault in Faults), Faults)

        Document = Kit.Author()
        Document.ColourChannels[0]['Roughness'] = 1.25
        Faults, _Facts = self.ValidateTemporary(Document)
        self.assertTrue(any('Roughness is not a double in [0, 1]' in Fault for Fault in Faults), Faults)

    def test_validator_rejects_unknown_and_duplicate_body_assignments(self):
        Kit = MechaBuilders[0]()
        Document = Kit.Author()
        Body, _Channel = Document.BodyColourChannels[0]
        Document.BodyColourChannels[0] = (Body, 'UnknownFinish')
        Faults, _Facts = self.ValidateTemporary(Document)
        self.assertTrue(any('targets unknown colour channel UnknownFinish' in Fault for Fault in Faults), Faults)

        Document = Kit.Author()
        Document.BodyColourChannels.append(Document.BodyColourChannels[0])
        Faults, _Facts = self.ValidateTemporary(Document)
        self.assertTrue(any('has more than one colour channel' in Fault for Fault in Faults), Faults)


if __name__ == '__main__':
    unittest.main()
