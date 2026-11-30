# Print link test kit

Proves whether an inspection's data can travel intact from Survey123 (then Field Maps) to a
separate print app through a link, on iPhone, Android and Windows.

**Pass rule:** the architecture clears if a sample-size inspection (11 findings x 800 characters)
**and** a long one (15 findings x 1,500 characters) arrive intact on every platform, with at
least one encoding.

## What's in the kit

| Folder | File | Purpose |
| --- | --- | --- |
| `web/` | `linktest.html`, `lz-string.min.js` | Receiver page. Reads the link, checks length and checksum, shows PASS or FAIL. |
| `survey123/` | `Print Link Test.xlsx`, `scripts/linktest.js` | Test survey for Survey123 Connect. |
| `fieldmaps/` | `arcade_linktest_synthetic.txt`, `arcade_linktest_real.txt` | Arcade for a Field Maps pop-up. |
| | `results.csv` | Sheet to record each run. |

## 1. Put the receiver online (10 minutes)

1. Upload `web/linktest.html` and `web/lz-string.min.js` to your GitHub Pages repository (same
   folder as the print page).
2. Open `https://YOURNAME.github.io/print-page-poc/linktest.html` on a computer. It should say
   **NO DATA** (that's correct: no link data yet).

## 2. Publish the Survey123 test survey (20 minutes)

1. In **Survey123 Connect**, create a new survey from the file `Print Link Test.xlsx`
   (New Survey > File > choose the xlsx). Connect creates the survey folder.
2. Copy `scripts/linktest.js` into that survey folder's `scripts` subfolder (create it if
   missing). Check it appears on Connect's **Scripts** tab.
3. In the xlsx, change the default of **Receiver address** (`base` row) to your GitHub Pages
   address, or type it in the form each time.
4. Publish the survey and share it with the testers.

Notes:
- Use the **classic Survey123 field app**. JavaScript functions are not available in Survey123
  Mobile, and they only run when the user is **signed in**.
- Nothing needs to be submitted. Open the survey, use the links, then discard.

## 3. Run the Survey123 tests

On each device (iPhone, Android, Windows), in the Survey123 field app:

1. Open **Print Link Test** > Collect.
2. Choose **Encoding** = Compressed. On the synthetic page, set findings and characters to each
   level below, then tap **Open receiver (synthetic)**.
3. On the receiver, note PASS or FAIL, tap **Copy result**, and paste into `results.csv`.
4. Repeat each level with **Encoding** = Plain.
5. Then the **real data** page: add 3 findings with pasted text containing `° & # ' " é %` and
   tap **Open receiver (real data)**. Also test with the device offline (airplane mode): the
   receiver page needs a connection the first time, so open it once online beforehand.

| Level | Findings | Characters each | Approx. link (compressed / plain) |
| --- | --- | --- | --- |
| 1 Sample size | 11 | 800 | 5,000 / 14,000 |
| 2 Long | 15 | 1,500 | 10,000 / 33,000 |
| 3 Large | 25 | 1,500 | 15,000 / 55,000 |
| 4 Breaking point | 40+ | 1,500 | raise until it fails |

Record which app the link opened in (Safari, an in-app browser, Edge): it is shown on the
receiver under **Opened in**.

## 4. Run the Field Maps tests (iPhone and Android)

1. In Map Viewer, open any pop-up in your test map > **Add content > Arcade** > paste
   `arcade_linktest_synthetic.txt`. Change `base`, `n` and `len`. Save the map.
2. In Field Maps, tap a feature > **Open receiver**. Record the result.
3. Repeat for the levels above by editing `n` and `len` (Field Maps has no compression, so only
   plain encoding applies; expect the plain link sizes).
4. For real data, paste `arcade_linktest_real.txt` into the Inspections pop-up and change the
   relationship and field names.

## 5. Later: repeat with the installed print app

These tests use a web link (`https://`). When the print module is packaged as an installed app,
repeat Levels 1 and 2 with its custom link (e.g. `agencyprint://`), especially on Windows,
where links between apps can be limited more tightly than in a browser.

## Reading the results

- **PASS**: length and checksum match; every character arrived.
- **FAIL: could not decode**: the link was cut short or altered. Note the link length: that's
  roughly the platform's limit.
- **Repaired "+" to spaces** note: the app altered the link, but the receiver could fix it.
  Record it; the print app will need the same repair.
- **Field Maps** sends no checksum (Arcade can't compute it), so only length is compared.
