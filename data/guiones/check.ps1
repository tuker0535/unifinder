$s="C:\Users\malhe\AppData\Local\Temp\claude\s\207371037831\scratchpad\uni"; $x=New-Object -ComObject Excel.Application; $x.DisplayAlerts=$false
try{ $wb=$x.Workbooks.Open("C:\Users\malhe\Downloads\Universidades EEUU y UE\Universidades EEUU y UE.xlsx",0,$true); $x.CalculateFull()
foreach($w in $wb.Worksheets){ $e=0; try{ $e=$w.UsedRange.SpecialCells(-4123,16).Count }catch{}; "$($w.Index) | $($w.UsedRange.Rows.Count) x $($w.UsedRange.Columns.Count) | errores $e" }
$p=$wb.Worksheets.Item(4); $n=$p.UsedRange.Rows.Count; foreach($r in 2,3,$n){ (1..15 | % { $p.Cells.Item($r,$_).Text }) -join " | " }
$i=0; foreach($a in @(@(1,"A1:N30"),@(1,"N1:AH30"),@(1,"AT1:BR30"),@(4,"A1:O30"),@(5,"A1:P9"),@(2,"A1:R22"),@(7,"A1:G30"),@(8,"A1:C20"))){ $i++; $ws=$wb.Worksheets.Item($a[0]); $ps=$ws.PageSetup; $ps.PrintArea=$a[1]; $ps.Orientation=2; $ps.Zoom=$false; $ps.FitToPagesWide=1; $ps.FitToPagesTall=1; $ws.ExportAsFixedFormat(0,"$s\t\p$i.pdf") }
$wb.Close($false) }catch{ "FALLA: $($_.Exception.Message)" }
$x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x)
