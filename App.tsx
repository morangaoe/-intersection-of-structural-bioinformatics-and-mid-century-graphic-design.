export default function App() {
  return (
    <div className="min-h-screen bg-[#EFEFEF] text-[#000000] font-['Inter',sans-serif] p-4 sm:p-8 flex justify-center selection:bg-[#FF0000] selection:text-[#EFEFEF]">
      <main className="w-full max-w-[2000px] border-t-4 border-l-4 border-[#000000] grid grid-cols-12 gap-0">
        
        {/* HEADER */}
        <header className="col-span-12 border-r-4 border-b-4 border-[#000000] p-2 flex justify-between items-center text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold bg-[#EFEFEF]">
          <span>MDFLEX // 001</span>
          <span className="hidden sm:inline">PROTEIN FLEXIBILITY SCORING CLI</span>
          <span>VERSION_1.0.0</span>
        </header>

        {/* HERO TITLE */}
        <section className="col-span-12 lg:col-span-9 border-r-4 border-b-4 border-[#000000] bg-[#FF0000] p-4 sm:p-8 lg:p-12 flex flex-col justify-end min-h-[40vh] md:min-h-[55vh]">
          <h1 className="text-[18vw] lg:text-[14vw] leading-[0.78] font-black tracking-[-0.04em] uppercase text-[#000000] break-words hyphens-none m-0 p-0">
            MDFLEX
          </h1>
        </section>

        {/* HERO META */}
        <section className="col-span-12 lg:col-span-3 border-r-4 border-b-4 border-[#000000] bg-[#000000] text-[#EFEFEF] p-4 sm:p-8 lg:p-12 flex flex-col justify-between">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-12 sm:mb-24">
            System_Architecture
          </p>
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-none tracking-[-0.02em] uppercase">
              PURE.
              <br />COMPUTATIONAL.
              <br />CLI.
            </h2>
          </div>
        </section>

        {/* DESCRIPTION - MASSIVE TEXT */}
        <section className="col-span-12 border-r-4 border-b-4 border-[#000000] p-4 sm:p-8 lg:p-12 bg-[#EFEFEF]">
          <p className="text-4xl sm:text-[6vw] lg:text-[5vw] leading-[0.9] font-black tracking-[-0.03em] uppercase max-w-[95%] text-[#000000]">
            A backend-only tool that reads a PDB file and writes a CSV of per-residue flexibility scores using three complementary methods. No inputs. No outputs. Just raw data telemetry.
          </p>
        </section>

        {/* METHOD 01 */}
        <section className="col-span-12 md:col-span-4 border-r-4 border-b-4 border-[#000000] p-4 sm:p-6 lg:p-8 flex flex-col justify-between min-h-[300px] bg-[#EFEFEF] hover:bg-[#000000] hover:text-[#EFEFEF] transition-none group cursor-default">
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold flex justify-between">
            <span>Method_01</span>
            <span className="text-[#FF0000] group-hover:text-[#FF0000]">B-FACTOR</span>
          </div>
          <div className="mt-12">
            <h3 className="text-[8vw] md:text-[5vw] lg:text-[4vw] font-black leading-[0.8] tracking-[-0.04em] uppercase mb-4">
              B-FAC
            </h3>
            <p className="text-sm sm:text-base lg:text-lg font-bold leading-[1.2] tracking-tight">
              Crystallographic displacement directly extracted from PDB structural data.
            </p>
          </div>
        </section>

        {/* METHOD 02 */}
        <section className="col-span-12 md:col-span-4 border-r-4 border-b-4 border-[#000000] p-4 sm:p-6 lg:p-8 flex flex-col justify-between min-h-[300px] bg-[#EFEFEF] hover:bg-[#000000] hover:text-[#EFEFEF] transition-none group cursor-default">
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold flex justify-between">
            <span>Method_02</span>
            <span className="text-[#FF0000] group-hover:text-[#FF0000]">CONTACT DENSITY</span>
          </div>
          <div className="mt-12">
            <h3 className="text-[8vw] md:text-[5vw] lg:text-[4vw] font-black leading-[0.8] tracking-[-0.04em] uppercase mb-4">
              DENSE
            </h3>
            <p className="text-sm sm:text-base lg:text-lg font-bold leading-[1.2] tracking-tight">
              Measuring how buried a residue is. Inverse measurement maps directly to flexibility.
            </p>
          </div>
        </section>

        {/* METHOD 03 */}
        <section className="col-span-12 md:col-span-4 border-r-4 border-b-4 border-[#000000] p-4 sm:p-6 lg:p-8 flex flex-col justify-between min-h-[300px] bg-[#EFEFEF] hover:bg-[#000000] hover:text-[#EFEFEF] transition-none group cursor-default">
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold flex justify-between">
            <span>Method_03</span>
            <span className="text-[#FF0000] group-hover:text-[#FF0000]">GNM MODEL</span>
          </div>
          <div className="mt-12">
            <h3 className="text-[8vw] md:text-[5vw] lg:text-[4vw] font-black leading-[0.8] tracking-[-0.04em] uppercase mb-4">
              GNM
            </h3>
            <p className="text-sm sm:text-base lg:text-lg font-bold leading-[1.2] tracking-tight">
              Gaussian Network Model predicting residue fluctuations mathematically.
            </p>
          </div>
        </section>

        {/* EXECUTE INFO */}
        <section className="col-span-12 lg:col-span-6 border-r-4 border-b-4 border-[#000000] p-4 sm:p-8 lg:p-12 flex flex-col justify-between bg-[#FF0000] text-[#000000]">
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold mb-12 sm:mb-24 text-[#000000]">
            Terminal_Operation
          </div>
          <div>
            <h3 className="text-7xl sm:text-[8vw] lg:text-[6vw] font-black tracking-[-0.04em] leading-[0.85] uppercase mb-6">
              EXECUTE.
            </h3>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold leading-[1.1] tracking-tight max-w-[80%]">
              Run pure computational analysis locally via the CLI.
            </p>
          </div>
        </section>

        {/* CODE BLOCK */}
        <section className="col-span-12 lg:col-span-6 border-r-4 border-b-4 border-[#000000] bg-[#000000] flex text-[#EFEFEF]">
          <div className="p-4 sm:p-8 lg:p-12 w-full overflow-hidden flex flex-col justify-center">
            <div className="text-[10px] uppercase tracking-[0.2em] font-bold mb-8 text-[#FF0000]">
              Bash_Script
            </div>
            <pre className="text-xs sm:text-sm lg:text-base font-mono leading-[1.4] whitespace-pre-wrap break-words selection:bg-[#FF0000] selection:text-[#EFEFEF]">
{`# 1. SETUP ENVIRONMENT
git clone <repo-url> && cd mdflex
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# 2. FETCH SAMPLE PDB (UBIQUITIN)
python data/fetch_sample.py

# 3. RUN ANALYSIS (NO VISUALS)
python run.py data/1ubq.pdb \\
  -o results/flexibility.csv \\
  --cutoff 7.5 \\
  --method all`}
            </pre>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="col-span-12 border-r-4 border-b-4 border-[#000000] p-4 sm:p-8 lg:p-12 bg-[#EFEFEF] flex flex-col sm:flex-row justify-between items-start sm:items-end">
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold mb-8 sm:mb-0">
            END_OF_DOCUMENT
            <br />
            NO_FURTHER_OUTPUT
          </div>
          <div className="text-[15vw] sm:text-[10vw] font-black leading-[0.75] tracking-[-0.04em] uppercase text-[#000000]">
            EOF
          </div>
        </footer>

      </main>
    </div>
  );
}